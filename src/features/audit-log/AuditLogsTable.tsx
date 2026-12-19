import { Badge } from '@/components/ui'
import { BaseSkeleton } from '@/components/ui/BaseSkeleton'
import { type AuditLogListItem } from '@/entities/audit-log'
import { USER_ROLES } from '@/entities/user'
import {
	ACTION_COLOR_MAP,
	ENTITY_ICON_MAP,
	ENTITY_TYPE_MAP,
	getActionTitle,
} from '@/shared/constants'
import { PlusIcon } from '@/shared/icons'
import { routes } from '@/shared/routes'
import { cn, formatDateTime } from '@/shared/utils'

interface AuditLogsTableProps {
	className?: string
	logs: AuditLogListItem[]
	isLoading: boolean
	isFetching: boolean
	onClick: (id: string) => void
}

export const AuditLogsTable = ({
	className,
	isLoading,
	logs,
	onClick,
	isFetching,
}: AuditLogsTableProps) => {
	if (!isLoading && logs.length === 0) {
		return <div className='p-8 text-center text-muted'>Записи не найдены</div>
	}

	return (
		<table className={cn('w-full rounded-xl overflow-hidden', className)}>
			<thead>
				<tr className='bg-wash'>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted'>
						Дата и время
					</th>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted'>
						Пользователь
					</th>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted'>
						Действие
					</th>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted'>
						Сущность
					</th>
				</tr>
			</thead>
			<tbody>
				{isLoading
					? Array.from({ length: 5 }).map((_, i) => (
							<tr key={i} className='border-t border-edge'>
								<td className='py-3 px-4'>
									<BaseSkeleton className='w-32 h-4' />
								</td>
								<td className='py-3 px-4'>
									<BaseSkeleton className='w-24 h-4' />
								</td>
								<td className='py-3 px-4'>
									<BaseSkeleton className='w-28 h-4' />
								</td>
								<td className='py-3 px-4'>
									<BaseSkeleton className='w-40 h-4' />
								</td>
							</tr>
						))
					: logs.map((log) => (
							<LogRow
								key={log.id}
								log={log}
								onClick={onClick}
								isFetching={isFetching}
							/>
						))}
			</tbody>
		</table>
	)
}

interface LogRowProps {
	log: AuditLogListItem
	onClick: (id: string) => void
	isFetching: boolean
}

const LogRow = ({ log, onClick, isFetching }: LogRowProps) => {
	return (
		<tr
			className={cn(
				'border-b border-edge/50 last:border-none hover:bg-wash/50 transition-colors cursor-pointer duration-200',
				isFetching && 'opacity-50 pointer-events-none',
			)}
			onClick={() => onClick(routes.auditLogs.details(log.id))}
		>
			<td className='py-3 px-4 text-sm'>{formatDateTime(log.createdAt)}</td>
			<td className='py-3 px-4 text-sm'>
				{log.user ? (
					<>
						{log.user.name}
						<span className='text-muted ml-1'>
							({USER_ROLES[log.user.role]})
						</span>
					</>
				) : (
					<span className='text-muted'>Пользователь удален</span>
				)}
			</td>
			<td className='py-3 px-4'>
				<div className='flex items-center gap-x-2'>
					<div
						className={cn(
							'w-7 h-7 rounded-full flex items-center justify-center shrink-0',
							ACTION_COLOR_MAP[log.action] || 'bg-wash text-muted',
						)}
					>
						{ENTITY_ICON_MAP[log.entityType] || <PlusIcon />}
					</div>
					<span className='text-sm font-medium'>
						{getActionTitle(log.action, log.entityType, log.changes)}
					</span>
				</div>
			</td>
			<td className='py-3 px-4'>
				<div className='flex items-center gap-x-2'>
					<span className='text-sm truncate max-w-[200px]'>
						{log.entityDisplayName}
					</span>
					<Badge variant='default' className='text-[10px] shrink-0'>
						{ENTITY_TYPE_MAP[log.entityType]}
					</Badge>
				</div>
			</td>
		</tr>
	)
}
