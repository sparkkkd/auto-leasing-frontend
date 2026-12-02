import { Link } from 'react-router-dom'

import { Badge, Card } from '@/components/ui'

import { BaseSkeleton } from '@/components/ui/BaseSkeleton'
import {
	getActivitySubtitle,
	getActivityTitle,
	type AuditAction,
	type EntityType,
	type RecentActivity,
} from '@/entities/audit-log'
import { useRecentActivity } from '@/entities/dashboard'
import {
	CarsIcon,
	ClientsIcon,
	DealsIcon,
	InvestorsIcon,
	KeyIcon,
	PaymentsIcon,
	PlusIcon,
} from '@/shared/icons'
import { routes } from '@/shared/routes'
import { cn } from '@/shared/utils'

interface ActivityFeedProps {
	className?: string
}

const entityIconMap: Record<EntityType, React.ReactNode> = {
	CAR: <CarsIcon />,
	CLIENT: <ClientsIcon />,
	INVESTOR: <InvestorsIcon />,
	DEAL: <DealsIcon />,
	PAYMENT: <PaymentsIcon />,
	EXPENSE: <PaymentsIcon />,
	DOCUMENT: <PlusIcon />,
	USER: <KeyIcon />,
}

const actionColorMap: Record<AuditAction, string> = {
	CREATE: 'bg-green-bg text-green',
	UPDATE: 'bg-blue-bg text-[#375F83]',
	DELETE: 'bg-red-bg text-red',
	LOGIN: 'bg-wash text-muted',
	LOGOUT: 'bg-wash text-muted',
}

export const ActivityFeed = ({ className }: ActivityFeedProps) => {
	const { data: activities, isLoading } = useRecentActivity()

	return (
		<Card
			className={cn('border border-edge flex flex-col space-y-2', className)}
			padding='sm'
		>
			<div className='flex items-center justify-between gap-x-3'>
				<h3 className='text-[17px] font-semibold text-ink'>
					Последние действия в системе
				</h3>
				<Badge
					variant='default'
					className='px-2 py-0.5 border border-edge font-medium translate-y-[1px]'
				>
					{activities?.length ?? 0}
				</Badge>
			</div>
			<div className='max-h-[338px] flex-1 overflow-y-auto custom-scrollbar'>
				{isLoading &&
					Array.from({ length: 5 }).map(() => (
						<BaseSkeleton className='my-[14.3px] w-[336px] h-[38px]' />
					))}
				{activities?.length &&
					!isLoading &&
					activities.map((activity) => (
						<ActivityRow key={activity.id} activity={activity} />
					))}
			</div>

			<Link
				to={routes.auditLogs}
				className='flex items-center gap-x-1.5 mt-1 text-sm font-semibold text-ink hover:text-accent transition-colors'
			>
				Открыть журнал
				<svg
					className='translate-y-[1px]'
					width='16'
					height='16'
					viewBox='0 0 16 16'
					fill='none'
					xmlns='http://www.w3.org/2000/svg'
				>
					<path
						d='M3.33337 8H12.6667'
						strokeWidth='1.13333'
						strokeLinecap='round'
						strokeLinejoin='round'
						stroke='currentColor'
					/>
					<path
						d='M8 3.33331L12.6667 7.99998L8 12.6666'
						strokeWidth='1.13333'
						strokeLinecap='round'
						strokeLinejoin='round'
						stroke='currentColor'
					/>
				</svg>
			</Link>
		</Card>
	)
}

const ActivityRow = ({ activity }: { activity: RecentActivity }) => {
	const icon = entityIconMap[activity.entityType] ?? <PlusIcon />
	const bg = actionColorMap[activity.action] ?? actionColorMap.CREATE

	return (
		<div className='py-[14.3px] px-3 flex items-start gap-x-[10px] border-b border-edge'>
			<div
				className={cn(
					'w-8 h-8 rounded-full flex items-center justify-center shrink-0',
					bg,
				)}
			>
				{icon}
			</div>
			<div className='flex flex-col gap-y-0.5 min-w-0'>
				<span className='text-sm font-semibold text-ink'>
					{getActivityTitle(activity)}
				</span>
				<span className='text-xs text-muted truncate'>
					{getActivitySubtitle(activity)}
				</span>
			</div>
		</div>
	)
}
