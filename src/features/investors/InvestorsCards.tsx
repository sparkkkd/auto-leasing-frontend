import { Badge, BaseSkeleton } from '@/components/ui'
import { cn, formatPhone } from '@/shared/utils'

import { INVESTOR_TYPE_MAP } from '@/entities/investor'
import type { InvestorListItem } from '@/entities/investor/types'
import { routes } from '@/shared/routes'

interface InvestorsCardsProps {
	className?: string
	investors: InvestorListItem[]
	isLoading: boolean
	isFetching: boolean
	onClick: (id: string) => void
}

export const InvestorsCards = ({
	className,
	investors,
	isLoading,
	isFetching,
	onClick,
}: InvestorsCardsProps) => {
	return (
		<div className={cn('md:hidden divide-y divide-edge', className)}>
			{isLoading ? (
				Array.from({ length: 5 }).map((_, i) => (
					<div key={i} className='p-4 space-y-3'>
						<BaseSkeleton className='w-3/4 h-5' />
						<BaseSkeleton className='w-1/2 h-4' />
					</div>
				))
			) : investors.length === 0 ? (
				<div className='p-8 text-center text-muted'>Инвесторы не найдены</div>
			) : (
				investors.map((investor) => (
					<div
						key={investor.id}
						className={cn(
							'p-4 hover:bg-wash/50 active:bg-wash transition-colors cursor-pointer',
							isFetching && 'opacity-50 pointer-events-none',
						)}
						onClick={() => onClick(routes.investors.details(investor.id))}
					>
						<div className='flex items-start justify-between gap-x-3'>
							<div className='min-w-0'>
								<div className='flex items-center gap-x-2 text-base font-semibold truncate'>
									{investor.name}
									<Badge
										variant={INVESTOR_TYPE_MAP[investor.type].variant}
										className='text-[10px] translate-y-[1.7px]'
									>
										{INVESTOR_TYPE_MAP[investor.type].label}
									</Badge>
								</div>

								<div className='flex items-center gap-2 mt-1'>
									{investor.phone && (
										<span className='text-sm text-muted truncate'>
											{formatPhone(investor.phone)}
										</span>
									)}
									<span className='text-sm text-muted truncate'>
										{investor.contactPerson}
									</span>
								</div>
							</div>
							<svg
								width='20'
								height='20'
								viewBox='0 0 20 20'
								fill='none'
								className='shrink-0 text-muted mt-1'
							>
								<path
									d='M7.5 15L12.5 10L7.5 5'
									stroke='currentColor'
									strokeWidth='1.5'
									strokeLinecap='round'
									strokeLinejoin='round'
								/>
							</svg>
						</div>
						<div className='mt-3 pt-3 border-t border-edge flex items-center gap-x-2'>
							<Badge variant='default' className='text-[11px]'>
								Сделки: {investor._count.deals}
							</Badge>
						</div>
					</div>
				))
			)}
		</div>
	)
}
