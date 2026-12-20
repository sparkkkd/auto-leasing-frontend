import { INVESTOR_TYPE_MAP } from '@/entities/investor'
import { routes } from '@/shared/routes'
import { cn, formatFullName, formatPhone } from '@/shared/utils'

import { Badge, Card } from '@/components/ui'
import { InvestorCardSkeleton } from './skeleton/InvestorCardSkeleton'

import type { InvestorListItem } from '@/entities/investor/types'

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
		<div className={cn('divide-y divide-edge', className)}>
			{isLoading ? (
				<div className='flex flex-col gap-y-4'>
					{Array.from({ length: 5 }).map((_, i) => (
						<InvestorCardSkeleton key={i} />
					))}
				</div>
			) : investors.length === 0 ? (
				<div className='p-8 text-center text-muted'>Инвесторы не найдены</div>
			) : (
				<div className='flex flex-col gap-y-4'>
					{investors.map((investor) => (
						<InvestorCard
							key={investor.id}
							investor={investor}
							isFetching={isFetching}
							onClick={onClick}
						/>
					))}
				</div>
			)}
		</div>
	)
}

interface InvestorCardProps {
	investor: InvestorListItem
	isFetching: boolean
	onClick: (id: string) => void
}

const InvestorCard = ({ investor, isFetching, onClick }: InvestorCardProps) => {
	return (
		<Card
			key={investor.id}
			className={cn(
				'p-4 hover:bg-wash/50 active:bg-wash transition-colors cursor-pointer',
				isFetching && 'opacity-50 pointer-events-none',
			)}
			onClick={() => onClick(routes.investors.details(investor.id))}
		>
			<div className='flex items-start justify-between gap-x-3'>
				<div className='min-w-0'>
					<div className='flex gap-x-2 text-base font-semibold truncate'>
						<div className='flex flex-wrap'>
							{formatFullName(
								investor.lastName,
								investor.firstName,
								investor.middleName,
							)}
						</div>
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
						{investor.contactPerson && (
							<span className='text-sm text-muted truncate'>
								{investor.contactPerson}
							</span>
						)}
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
			<div className='mt-3 pt-3 border-t border-edge/50 flex items-center gap-x-2'>
				<Badge variant='default' className='text-[11px]'>
					Сделки: {investor._count.dealInvestors}
				</Badge>
				{investor.dealInvestors.some((di) => di.deal.status === 'ACTIVE') && (
					<Badge variant='success' className='text-[11px]'>
						Есть активная
					</Badge>
				)}
			</div>
		</Card>
	)
}
