import { useNavigate, useParams } from 'react-router-dom'

import { Spinner } from '@/components/ui'
import { BackButton } from '@/components/ui/BackButton'
import { useInvestorById } from '@/entities/investor/hooks'
import { InvestorDetailsDeals } from '@/features/investors/investor-details/InvestorDetailsDeals'
import { InvestorDetailsHeader } from '@/features/investors/investor-details/InvestorDetailsHeader'
import { InvestorDetailsInfo } from '@/features/investors/investor-details/InvestorDetailsInfo'
import { routes } from '@/shared/routes'

export const InvestorDetailsPage = () => {
	const navigate = useNavigate()

	const { id } = useParams<{ id: string }>()
	const { data: investor, isLoading } = useInvestorById(id || '')

	if (isLoading || !investor) {
		return (
			<div className='flex items-center justify-center min-h-[400px]'>
				<Spinner />
			</div>
		)
	}

	return (
		<div className='space-y-6'>
			<BackButton onClick={() => navigate(routes.investors.list)} />

			<InvestorDetailsHeader investor={investor} />
			<InvestorDetailsInfo investor={investor} />
			{investor.deals.length > 0 && (
				<InvestorDetailsDeals deals={investor.deals} />
			)}
		</div>
	)
}
