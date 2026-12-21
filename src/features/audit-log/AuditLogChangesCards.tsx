import { Link } from 'react-router-dom'

import { routes } from '@/shared/routes'
import { cn, getFieldLabel } from '@/shared/utils'
import { formatInvestorValue } from './lib/formatInvestorValue'

import { AuditFieldValue } from '@/features/audit-log/AuditFieldValue'

import { type ChangeField, type InvestorChange } from '@/entities/audit-log'

interface AuditLogChangesCardsProps {
	className?: string
	changedFields: ChangeField[]
	entityNames?: Record<string, Record<string, string>>
}

export const AuditLogChangesCards = ({
	className,
	changedFields,
	entityNames,
}: AuditLogChangesCardsProps) => {
	return (
		<div className={cn('divide-y divide-edge', className)}>
			{changedFields.map((field) => {
				if (field.name === 'investors' && Array.isArray(field.after)) {
					return (
						<div key={field.name} className='p-4 space-y-3'>
							<div className='text-sm font-semibold'>
								{getFieldLabel(field.name)}
							</div>
							<div className='space-y-3'>
								{(field.after as InvestorChange[]).map((invChange, idx) => (
									<div
										key={idx}
										className='p-3 bg-wash/30 rounded-lg border border-edge'
									>
										<div className='flex items-center gap-2 mb-2'>
											<Link
												to={routes.investors.details(invChange.investorId)}
												className='font-semibold text-sm text-accent'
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
											<div className='space-y-2'>
												{Object.entries(invChange.changes).map(([key, val]) => (
													<div key={key} className='text-sm'>
														<div className='text-[10px] uppercase tracking-wider text-muted mb-1'>
															{getFieldLabel(key)}
														</div>
														<div className='flex items-center gap-2'>
															<span className='text-red-600 bg-red-50 px-2 py-1 rounded border border-red-100 dark:bg-red-950/40 dark:border-none'>
																{formatInvestorValue(key, val.old)}
															</span>
															<span className='text-muted'>→</span>
															<span className='text-green-600 bg-green-50 px-2 py-1 rounded border border-green-100 dark:bg-green-950 dark:border-none font-medium'>
																{formatInvestorValue(key, val.new)}
															</span>
														</div>
													</div>
												))}
											</div>
										)}

										{(invChange.type === 'added' ||
											invChange.type === 'removed') &&
											invChange.data && (
												<div className='space-y-2'>
													{Object.entries(invChange.data).map(([key, val]) => (
														<div key={key} className='text-sm'>
															<div className='text-[10px] uppercase tracking-wider text-muted mb-1'>
																{getFieldLabel(key)}
															</div>
															<div
																className={cn(
																	'px-2 py-1 rounded border',
																	invChange.type === 'added'
																		? 'text-green-600 bg-green-50 border-green-100 dark:bg-green-950 dark:border-none'
																		: 'text-red-600 bg-red-50 border-red-100 dark:bg-red-950/40 dark:border-none',
																)}
															>
																{formatInvestorValue(key, val)}
															</div>
														</div>
													))}
												</div>
											)}
									</div>
								))}
							</div>
						</div>
					)
				}

				return (
					<div key={field.name} className='p-4 space-y-3'>
						<div className='text-sm font-semibold'>
							{getFieldLabel(field.name)}
						</div>
						<div className='space-y-2'>
							<div>
								<div className='text-[10px] uppercase tracking-wider text-muted mb-1'>
									Было
								</div>
								<div className='text-sm text-red-600 bg-red-50 p-2 rounded border border-red-100 break-all dark:bg-red-950/40 dark:border-none'>
									<AuditFieldValue
										value={field.before}
										fieldName={field.name}
										entityNames={entityNames?.[field.name]}
										isOldValue={true}
									/>
								</div>
							</div>
							<div>
								<div className='text-[10px] uppercase tracking-wider text-muted mb-1'>
									Стало
								</div>
								<div className='text-sm text-green-600 bg-green-50 p-2 rounded border border-green-100 break-all dark:bg-green-950 dark:border-none'>
									<AuditFieldValue
										value={field.after}
										fieldName={field.name}
										entityNames={entityNames?.[field.name]}
									/>
								</div>
							</div>
						</div>
					</div>
				)
			})}
		</div>
	)
}
