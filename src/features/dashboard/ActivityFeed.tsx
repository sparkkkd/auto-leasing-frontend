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
import { useMediaQuery } from '@/shared/hooks/useMediaQuery'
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

	const isMobile = useMediaQuery('(max-width: 768px)')

	return (
		<Card
			className={cn(
				'mt-4 flex flex-col space-y-2 w-full',
				'md:mb-2',
				'lg:mb-0',
				'xl:mt-0',
				className,
			)}
			padding={!isMobile ? 'sm' : 'none'}
			isClean={isMobile}
		>
			<div className={cn('px-2', 'lg:px-0')}>
				<div className='flex items-center justify-between'>
					<h3 className={cn('text-xl font-semibold', 'lg:text-[17px]')}>
						Последние действия в системе
					</h3>
					<Badge
						variant='default'
						className={cn(
							'px-1.5 py-[1px] pb-[2px] translate-y-[2.5px] border border-edge font-medium',
							'lg:px-2 lg:py-0.5 lg:translate-y-[1px]',
						)}
					>
						{activities?.length ?? 0}
					</Badge>
				</div>
				<Link
					to={routes.auditLogs}
					className='lg:hidden flex items-center gap-x-1.5 mt-1 text-xs font-semibold text-ink hover:text-accent transition-colors'
				>
					Открыть журнал
					<svg
						className='w-3 h-3 translate-y-[1.15px]'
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
			</div>
			<div
				className={cn(
					'space-y-2',
					'xl:max-h-[338px] xl:flex-1 xl:space-y-0 xl:overflow-y-auto xl:custom-scrollbar',
				)}
			>
				{isLoading &&
					Array.from({ length: 5 }).map((_, i) => (
						<BaseSkeleton key={i} className='my-[14.3px] w-[336px] h-[38px]' />
					))}
				{activities?.length &&
					!isLoading &&
					activities.map((activity) => (
						<ActivityRow
							key={activity.id}
							activity={activity}
							isMobile={isMobile}
						/>
					))}
			</div>

			<Link
				to={routes.auditLogs}
				className='hidden lg:flex items-center gap-x-1.5 mt-1 text-sm font-semibold text-ink hover:text-accent transition-colors'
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

const ActivityRow = ({
	activity,
	isMobile,
}: {
	activity: RecentActivity
	isMobile: boolean
}) => {
	const icon = entityIconMap[activity.entityType] ?? <PlusIcon />
	const bg = actionColorMap[activity.action] ?? actionColorMap.CREATE

	return (
		<Card isClean={!isMobile} padding='none'>
			<div className='py-[14.3px] px-3 flex items-start gap-x-[10px] md:border-b md:border-edge'>
				<div
					className={cn(
						'w-8 h-8 rounded-full flex items-center justify-center shrink-0',
						bg,
					)}
				>
					{icon}
				</div>
				<div className='flex flex-col gap-y-0.5 min-w-0'>
					<span
						className={cn(
							'text-sm font-semibold',
							'md:text-[16px]',
							'lg:text-sm',
						)}
					>
						{getActivityTitle(activity)}
					</span>
					<span className='text-xs text-muted truncate'>
						{getActivitySubtitle(activity)}
					</span>
				</div>
			</div>
		</Card>
	)
}
