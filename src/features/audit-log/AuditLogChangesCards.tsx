import { type ChangeField } from '@/entities/audit-log'
import { AuditFieldValue } from '@/features/audit-log/AuditFieldValue'
import { cn, getFieldLabel } from '@/shared/utils'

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
			{changedFields.map((field) => (
				<div key={field.name} className='p-4 space-y-3'>
					<div className='text-sm font-semibold text-ink'>
						{getFieldLabel(field.name)}
					</div>
					<div className='space-y-2'>
						<div>
							<div className='text-[10px] uppercase tracking-wider text-muted mb-1'>
								Было
							</div>
							<div className='text-sm text-red-600 bg-red-50 p-2 rounded border border-red-100 break-all'>
								<AuditFieldValue
									value={field.before}
									fieldName={field.name}
									entityNames={entityNames?.[field.name]}
								/>
							</div>
						</div>
						<div>
							<div className='text-[10px] uppercase tracking-wider text-muted mb-1'>
								Стало
							</div>
							<div className='text-sm text-green-600 bg-green-50 p-2 rounded border border-green-100 break-all'>
								<AuditFieldValue
									value={field.after}
									fieldName={field.name}
									entityNames={entityNames?.[field.name]}
								/>
							</div>
						</div>
					</div>
				</div>
			))}
		</div>
	)
}
