import { Badge, Card } from '@/components/ui'
import { BaseSkeleton } from '@/components/ui/BaseSkeleton'
import { useRecentDeals } from '@/entities/dashboard'
import { RecentDealsCards } from '@/features/dashboard/RecentDealsCards'
import { RecentDealsTable } from '@/features/dashboard/RecentDealsTable'
import { useMediaQuery } from '@/shared/hooks/useMediaQuery'
import { ArrowIcon } from '@/shared/icons/ArrowIcon'
import { routes } from '@/shared/routes'
import { cn } from '@/shared/utils'
import { Link } from 'react-router-dom'

interface RecentDealsTableProps {
	className?: string
}

export const RecentDeals = ({ className }: RecentDealsTableProps) => {
	const { data: deals, isLoading } = useRecentDeals()
	const visibleDeals = deals?.length ?? 0

	const isMobile = useMediaQuery('(max-width: 767px)')

	return (
		<Card className={cn(className, 'w-full')} padding='none' isClean={isMobile}>
			{/* Header */}
			<div
				className={cn(
					'px-2 flex flex-col gap-y-1',
					'md:py-3 md:px-3 md:justify-between md:flex-row',
					'lg:py-4.5 lg:px-4 lg:gap-y-0 lg:items-center lg:justify-between',
				)}
			>
				<div className='flex items-center gap-x-2'>
					<h3
						className={cn(
							'text-xl font-semibold',
							'lg:text-[17px] lg:leading-[135%]',
						)}
					>
						Последние активные сделки
					</h3>

					{isLoading ? (
						<BaseSkeleton className='w-[47px] h-[22px] bg-wash rounded-full translate-y-[1px]' />
					) : (
						<Badge
							variant='default'
							className={cn(
								'hidden py-0.5 px-2 border border-edge',
								'md:flex md:translate-y-[2px]',
								'lg:translate-y-[1px]',
							)}
						>
							{visibleDeals} из {visibleDeals}
						</Badge>
					)}
				</div>
				<Link
					to={routes.deals.list}
					className={cn(
						'w-fit flex items-center gap-x-1.5 text-xs font-semibold',
						' lg:text-sm lg:leading-[142%] lg:hover:text-accent lg:transition-colors',
					)}
				>
					Смотреть все
					<ArrowIcon
						className={cn(
							'w-3 h-3 translate-y-[1.15px]',
							'lg:w-4 lg:h-4 lg:translate-y-[1px]',
						)}
					/>
				</Link>
			</div>

			<RecentDealsTable
				// className='hidden lg:flex'
				className='hidden md:flex'
				deals={deals}
				isLoading={isLoading}
			/>
			<RecentDealsCards
				// className='lg:hidden mt-2'
				className='md:hidden mt-2'
				deals={deals}
				isLoading={isLoading}
			/>
		</Card>
	)
}
