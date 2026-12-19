import { type ChangeField } from '@/entities/audit-log'
import { AuditFieldValue } from '@/features/audit-log/AuditFieldValue'
import { cn, getFieldLabel } from '@/shared/utils'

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
				{changedFields.map((field) => (
					<tr
						key={field.name}
						className={cn('border-b border-edge last:border-none')}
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
				))}
			</tbody>
		</table>
	)
}
