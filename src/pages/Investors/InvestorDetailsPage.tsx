import { useNavigate, useParams } from 'react-router-dom'

import { useInvestorById } from '@/entities/investor/hooks'
import { useBreadcrumbs } from '@/shared/hooks'
import { routes } from '@/shared/routes'

import { Spinner } from '@/components/ui'
import { BackButton } from '@/components/ui/BackButton'
import { DocumentsSection } from '@/features/documents/DocumentsSection'
import { DocumentFormModal } from '@/features/documents/modal/DocumentFormModal'
import { InvestorDetailsDeals } from '@/features/investors/investor-details/InvestorDetailsDeals'
import { InvestorDetailsHeader } from '@/features/investors/investor-details/InvestorDetailsHeader'
import { InvestorDetailsInfo } from '@/features/investors/investor-details/InvestorDetailsInfo'
import { useCan } from '@/shared/hooks/useCan'
import { queryKeys } from '@/shared/lib/queryKeys'
import { useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'

export const InvestorDetailsPage = () => {
	const navigate = useNavigate()

	const queryClient = useQueryClient()

	const { can } = useCan()
	const isEmployee = can(['MANAGER', 'ADMIN'])

	const [isDocModalOpen, setIsDocModalOpen] = useState(false)

	const { id } = useParams<{ id: string }>()
	const { data: investor, isLoading } = useInvestorById(id || '')

	useBreadcrumbs([
		'Рабочее пространство',
		'Инвесторы',
		investor ? `${investor.name}` : '',
	])

	if (isLoading || !investor) {
		return (
			<div className='flex items-center justify-center min-h-[400px]'>
				<Spinner />
			</div>
		)
	}

	const handleDocumentSuccess = () => {
		if (investor.id) {
			queryClient.invalidateQueries({
				queryKey: queryKeys.investors.detail(investor.id),
			})
			queryClient.invalidateQueries({ queryKey: queryKeys.documents.lists() })
		}
	}

	return (
		<div className='space-y-6'>
			<BackButton onClick={() => navigate(routes.investors.list)} />

			<InvestorDetailsHeader
				investor={investor}
				navigate={() => navigate(routes.investors.list)}
			/>
			<InvestorDetailsInfo investor={investor} />

			{investor.documents && (
				<DocumentsSection
					documents={investor.documents}
					title='Документы инвестора'
					canAdd={isEmployee}
					onAddDocument={() => setIsDocModalOpen(true)}
				/>
			)}

			{investor.deals.length > 0 && (
				<InvestorDetailsDeals deals={investor.deals} />
			)}

			{isEmployee && (
				<DocumentFormModal
					isOpen={isDocModalOpen}
					onClose={() => setIsDocModalOpen(false)}
					preselectedEntity={{
						type: 'investor',
						id: investor.id,
						displayName: investor.name,
					}}
					onSuccess={handleDocumentSuccess}
				/>
			)}
		</div>
	)
}
