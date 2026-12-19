import { Badge, Card } from '@/components/ui'
import {
	ACTION_COLOR_MAP,
	ENTITY_ICON_MAP,
	ENTITY_TYPE_MAP,
	getActionTitle,
} from '@/shared/constants'
import { PlusIcon } from '@/shared/icons'
import { cn, formatDateTime } from '@/shared/utils'

import { type AuditLogDetails } from '@/entities/audit-log'

interface AuditLogHeaderProps {
	className?: string
	log: AuditLogDetails
}

export const AuditLogHeader = ({ className, log }: AuditLogHeaderProps) => {
	const entityTitle = log.entityDisplayName

	const actionTitle = getActionTitle(
		log.action,
		log.entityType,
		log.changes,
		true,
	)

	const fullTitle =
		entityTitle && entityTitle !== 'Не указано'
			? `${actionTitle}: ${entityTitle}`
			: actionTitle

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
					<h1 className='text-xl font-bold'>{fullTitle}</h1>
					<Badge variant='default' className='w-fit md:translate-y-[2px]'>
						{ENTITY_TYPE_MAP[log.entityType]}
					</Badge>
				</div>

				<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm'>
					<div>
						<div className='text-muted text-xs mb-1'>Автор</div>
						<div className='font-medium'>
							{log.user ? (
								<>
									{log.user.name} ({log.user.role})
								</>
							) : (
								<span className='text-muted'>Пользователь удален</span>
							)}
						</div>
					</div>
					<div>
						<div className='text-muted text-xs mb-1'>Дата и время</div>
						<div className='font-medium'>{formatDateTime(log.createdAt)}</div>
					</div>
					<div>
						<div className='text-muted text-xs mb-1'>IP-адрес</div>
						<div className='font-medium'>{log.ipAddress || 'Не указан'}</div>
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
