import { Link } from 'react-router-dom'

import { routes } from '@/shared/routes'
import { cn, getFieldLabel } from '@/shared/utils'
import { formatInvestorValue } from './lib/formatInvestorValue'

import { AuditFieldValue } from '@/features/audit-log/AuditFieldValue'

import { type ChangeField, type InvestorChange } from '@/entities/audit-log'

interface AuditLogChangesTableProps {
	className?: string
	changedFields: ChangeField[]
	entityNames?: Record<string, Record<string, string>>
}

export const AuditLogChangesTable = ({
	className,
	changedFields,
	entityNames,
}: AuditLogChangesTableProps) => {
	return (
		<table className={cn('w-full', className)}>
			<thead>
				<tr className='bg-wash text-left'>
					<th className='py-3 px-4 text-sm font-medium text-muted w-1/3'>
						Поле
					</th>
					<th className='py-3 px-4 text-sm font-medium text-muted w-1/3'>
						Было
					</th>
					<th className='py-3 px-4 text-sm font-medium text-muted w-1/3'>
						Стало
					</th>
				</tr>
			</thead>
			<tbody>
				{changedFields.map((field) => {
					if (field.name === 'investors' && Array.isArray(field.after)) {
						return (
							<tr
								key={field.name}
								className='border-b border-edge last:border-none'
							>
								<td className='py-3 px-4 text-sm font-medium align-top'>
									Инвесторы в сделке
								</td>
								<td colSpan={2} className='py-3 px-4 text-sm'>
									<div className='space-y-3'>
										{(field.after as InvestorChange[]).map((invChange, idx) => (
											<div
												key={idx}
												className='p-3 bg-wash/30 rounded-lg border border-edge'
											>
												<div className='flex items-center gap-2 mb-2'>
													<Link
														to={routes.investors.details(invChange.investorId)}
														className='font-semibold text-accent'
													>
														{invChange.investorName}
													</Link>
													{invChange.type === 'added' && (
														<span className='text-xs bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 px-2 py-0.5 rounded'>
															Добавлен
														</span>
													)}
													{invChange.type === 'removed' && (
														<span className='text-xs bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 px-2 py-0.5 rounded'>
															Удален
														</span>
													)}
													{invChange.type === 'updated' && (
														<span className='text-xs bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 px-2 py-0.5 rounded'>
															Изменен
														</span>
													)}
												</div>

												{invChange.type === 'updated' && invChange.changes && (
													<div className='space-y-1.5'>
														{Object.entries(invChange.changes).map(
															([key, val]) => (
																<div
																	key={key}
																	className='flex items-center gap-2 text-sm'
																>
																	<span className='text-muted w-40 shrink-0'>
																		{getFieldLabel(key)}:
																	</span>
																	<span className='text-red-600 dark:text-red-400'>
																		{formatInvestorValue(key, val.old)}
																	</span>
																	<span className='text-muted'>→</span>
																	<span className='text-green-600 font-medium'>
																		{formatInvestorValue(key, val.new)}
																	</span>
																</div>
															),
														)}
													</div>
												)}

												{(invChange.type === 'added' ||
													invChange.type === 'removed') &&
													invChange.data && (
														<div className='space-y-1 text-sm text-muted'>
															{Object.entries(invChange.data).map(
																([key, val]) => (
																	<div key={key} className='flex gap-2'>
																		<span className='w-40 shrink-0'>
																			{getFieldLabel(key)}:
																		</span>
																		<span
																			className={cn(
																				invChange.type === 'added' &&
																					'text-green-600',

																				invChange.type === 'removed' &&
																					'text-red-600 dark:text-red-400',
																			)}
																		>
																			{formatInvestorValue(key, val)}
																		</span>
																	</div>
																),
															)}
														</div>
													)}
											</div>
										))}
									</div>
								</td>
							</tr>
						)
					}

					return (
						<tr
							key={field.name}
							className='border-b border-edge last:border-none'
						>
							<td className='py-3 px-4 text-sm font-medium'>
								{getFieldLabel(field.name)}
							</td>
							<td className='py-3 px-4 text-sm text-red-600 font-mono break-all'>
								<AuditFieldValue
									value={field.before}
									fieldName={field.name}
									entityNames={entityNames?.[field.name]}
									isOldValue={true}
								/>
							</td>
							<td className='py-3 px-4 text-sm text-green-600 font-mono break-all'>
								<AuditFieldValue
									value={field.after}
									fieldName={field.name}
									entityNames={entityNames?.[field.name]}
								/>
							</td>
						</tr>
					)
				})}
			</tbody>
		</table>
	)
}
