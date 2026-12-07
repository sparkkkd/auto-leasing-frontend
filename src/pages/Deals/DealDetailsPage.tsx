import { useNavigate, useParams } from 'react-router-dom'

import { Spinner } from '@/components/ui'
import { BackButton } from '@/components/ui/BackButton'
import { useDealById } from '@/entities/deal/hooks'
import { DealDetailsFinance } from '@/features/deals/deals-details/DealDetailsFinance'
import { DealDetailsHeader } from '@/features/deals/deals-details/DealDetailsHeader'
import { DealDetailsParties } from '@/features/deals/deals-details/DealDetailsParties'
import { DealDetailsPayments } from '@/features/deals/deals-details/DealDetailsPayments'
import { routes } from '@/shared/routes'

export const DealDetailsPage = () => {
	const navigate = useNavigate()

	const { id } = useParams<{ id: string }>()
	const { data: deal, isLoading } = useDealById(id || '')

	if (isLoading || !deal) {
		return (
			<div className='flex items-center justify-center min-h-[400px]'>
				<Spinner />
			</div>
		)
	}

	return (
		<div className='space-y-6'>
			<BackButton onClick={() => navigate(routes.deals.list)} />
			<DealDetailsHeader deal={deal} />
			<DealDetailsFinance deal={deal} />
			<DealDetailsParties deal={deal} />
			<DealDetailsPayments payments={deal.payments} />
		</div>
	)
}
