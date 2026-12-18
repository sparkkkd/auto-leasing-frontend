import { Link } from 'react-router-dom'

import { Badge, Card } from '@/components/ui'
import { DEAL_STATUS_MAP } from '@/entities/deal'
import { routes } from '@/shared/routes'

import type { InvestorDeal } from '@/entities/investor/types'

interface InvestorDetailsDealsProps {
	deals: InvestorDeal[]
}

export const InvestorDetailsDeals = ({ deals }: InvestorDetailsDealsProps) => {
	return (
		<Card className='p-4 md:p-6'>
			<h2 className='text-lg font-semibold mb-4'>Сделки</h2>
			<div className='space-y-3'>
				{deals.map((deal) => (
					<Link
						key={deal.deal.id}
						to={routes.deals.details(deal.deal.id)}
						className='block p-4 border border-edge rounded-lg hover:bg-wash/50 transition-colors'
					>
						<div className='flex items-center gap-2 mb-1'>
							<span className='text-sm font-semibold text-accent hover:underline'>
								{deal.deal.contractNumber}
							</span>
							<Badge variant={DEAL_STATUS_MAP[deal.deal.status].variant}>
								{DEAL_STATUS_MAP[deal.deal.status].label}
							</Badge>
						</div>
					</Link>
				))}
			</div>
		</Card>
	)
}
