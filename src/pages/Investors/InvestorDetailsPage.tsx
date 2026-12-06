import { useParams } from 'react-router-dom'

import { Spinner } from '@/components/ui'
import { useInvestorById } from '@/entities/investor/hooks'
import { InvestorDetailsDeals } from '@/features/investors/investor-details/InvestorDetailsDeals'
import { InvestorDetailsHeader } from '@/features/investors/investor-details/InvestorDetailsHeader'
import { InvestorDetailsInfo } from '@/features/investors/investor-details/InvestorDetailsInfo'

export const InvestorDetailsPage = () => {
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
			<InvestorDetailsHeader investor={investor} />
			<InvestorDetailsInfo investor={investor} />
			{investor.deals.length > 0 && (
				<InvestorDetailsDeals deals={investor.deals} />
			)}
		</div>
	)
}
