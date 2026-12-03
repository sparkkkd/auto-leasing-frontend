import { Badge, Card } from '@/components/ui'
import {
	ACTION_COLOR_MAP,
	ENTITY_ICON_MAP,
	getActionTitle,
} from '@/shared/constants'
import { PlusIcon } from '@/shared/icons'
import { cn, formatDateTime } from '@/shared/utils'

import {
	ENTITY_TYPE_MAP,
	formatEntitySummary,
	type AuditLogDetails,
} from '@/entities/audit-log'

interface AuditLogHeaderProps {
	className?: string
	log: AuditLogDetails
}

export const AuditLogHeader = ({ className, log }: AuditLogHeaderProps) => {
	const entityTitle = formatEntitySummary(log.entityType, log.summary)

	return (
		<Card
			padding='md'
			className={cn(
				'flex flex-col md:flex-row md:items-start gap-4',
				className,
			)}
		>
			<div
				className={cn(
					'w-12 h-12 rounded-full flex items-center justify-center shrink-0',
					ACTION_COLOR_MAP[log.action] || 'bg-wash text-muted',
				)}
			>
				{ENTITY_ICON_MAP[log.entityType] || <PlusIcon />}
			</div>
			<div className='flex-1 space-y-2'>
				<div className='flex flex-col sm:flex-row sm:items-center gap-2'>
					<h1 className='text-xl font-bold text-ink'>
						{getActionTitle(log.action, log.entityType, entityTitle)}
					</h1>
					<Badge variant='default' className='w-fit'>
						{ENTITY_TYPE_MAP[log.entityType]}
					</Badge>
				</div>

				<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm'>
					<div>
						<div className='text-muted text-xs mb-1'>Пользователь</div>
						<div className='font-medium text-ink'>
							{log.user.name} ({log.user.role})
						</div>
					</div>
					<div>
						<div className='text-muted text-xs mb-1'>Дата и время</div>
						<div className='font-medium text-ink'>
							{formatDateTime(log.createdAt)}
						</div>
					</div>
					<div>
						<div className='text-muted text-xs mb-1'>IP-адрес</div>
						<div className='font-medium text-ink'>
							{log.ipAddress || 'Не указан'}
						</div>
					</div>
					<div>
						<div className='text-muted text-xs mb-1'>ID сущности</div>
						<div className='font-mono text-xs text-muted bg-wash px-2 py-1 rounded w-fit'>
							{log.entityId}
						</div>
					</div>
				</div>
			</div>
		</Card>
	)
}
