import { Badge, Card } from '@/components/ui'
import { BaseSkeleton } from '@/components/ui/BaseSkeleton'
import {
	formatEntitySummary,
	type AuditLogListItem,
} from '@/entities/audit-log'
import {
	ACTION_COLOR_MAP,
	ENTITY_ICON_MAP,
	ENTITY_MAP,
	getActionTitle,
} from '@/shared/constants'
import { PlusIcon } from '@/shared/icons'
import { routes } from '@/shared/routes'
import { cn, formatDateTime } from '@/shared/utils'

interface AuditLogsCardsProps {
	className?: string
	logs: AuditLogListItem[]
	isLoading: boolean
	isFetching: boolean
	onClick: (id: string) => void
}

export const AuditLogsCards = ({
	className,
	isLoading,
	logs,
	onClick,
	isFetching,
}: AuditLogsCardsProps) => {
	return (
		<div className={cn('space-y-2', className)}>
			{isLoading ? (
				Array.from({ length: 5 }).map((_, i) => (
					<div key={i} className='p-4 border-b border-edge space-y-2'>
						<BaseSkeleton className='w-full h-4' />
						<BaseSkeleton className='w-3/4 h-4' />
						<BaseSkeleton className='w-1/2 h-4' />
					</div>
				))
			) : logs.length === 0 ? (
				<div className='p-8 text-center text-muted'>Записи не найдены</div>
			) : (
				logs.map((log) => (
					<LogCard
						key={log.id}
						log={log}
						isFetching={isFetching}
						onClick={() => onClick(routes.auditLogs.details(log.id))}
					/>
				))
			)}
		</div>
	)
}

interface LogCardProps {
	log: AuditLogListItem
	onClick: () => void
	isFetching: boolean
}

const LogCard = ({ log, onClick, isFetching }: LogCardProps) => {
	const entityTitle = formatEntitySummary(log.entityType, log.summary)

	return (
		<Card
			className={cn(
				'p-4 border-b border-edge last:border-b-0 hover:bg-wash/50 active:bg-wash transition-colors cursor-pointer duration-200',
				isFetching && 'opacty-50 pointer-events-none',
			)}
			onClick={onClick}
		>
			<div className='flex items-start justify-between gap-x-3'>
				<div className='flex items-center gap-x-2.5 min-w-0'>
					<div
						className={cn(
							'w-8 h-8 rounded-full flex items-center justify-center shrink-0',
							ACTION_COLOR_MAP[log.action] || 'bg-wash text-muted',
						)}
					>
						{ENTITY_ICON_MAP[log.entityType] || <PlusIcon />}
					</div>
					<div className='min-w-0'>
						<div className='text-sm font-semibold text-ink truncate'>
							{getActionTitle(log.action, log.entityType)}
						</div>
						<div className='text-xs text-muted mt-0.5'>
							{formatDateTime(log.createdAt)}
						</div>
					</div>
				</div>
				<Badge variant='default' className='text-[10px] shrink-0'>
					{ENTITY_MAP[log.entityType]}
				</Badge>
			</div>

			<div className='mt-3 pt-3 border-t border-edge flex items-center justify-between'>
				<div className='text-sm text-ink truncate'>{entityTitle}</div>
				<svg
					width='16'
					height='16'
					viewBox='0 0 16 16'
					fill='none'
					className='shrink-0 text-muted'
				>
					<path
						d='M6 3L11 8L6 13'
						stroke='currentColor'
						strokeWidth='1.5'
						strokeLinecap='round'
						strokeLinejoin='round'
					/>
				</svg>
			</div>

			<div className='mt-2 text-xs text-muted'>
				{log.user.name} ({log.user.role})
			</div>
		</Card>
	)
}
