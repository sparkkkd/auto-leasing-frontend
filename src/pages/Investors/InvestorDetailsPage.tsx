import { useNavigate, useParams } from 'react-router-dom'

import {
	useInvestorById,
	useInvestorPaymentSchedule,
} from '@/entities/investor/hooks'
import { useBreadcrumbs } from '@/shared/hooks'
import { routes } from '@/shared/routes'

import { Spinner } from '@/components/ui'
import { BackButton } from '@/components/ui/BackButton'
import type { InvestorPaymentScheduleItem } from '@/entities/investor'

import { DocumentsSection } from '@/features/documents/DocumentsSection'
import { DocumentFormModal } from '@/features/documents/modal/DocumentFormModal'
import { InvestorDetailsDeals } from '@/features/investors/investor-details/InvestorDetailsDeals'
import { InvestorDetailsHeader } from '@/features/investors/investor-details/InvestorDetailsHeader'
import { InvestorDetailsInfo } from '@/features/investors/investor-details/InvestorDetailsInfo'
import { InvestorDetailsPaymentSchedule } from '@/features/investors/investor-details/InvestorDetailsPaymentSchedule'
import { PaymentFormModal } from '@/features/payments/modal/PaymentFormModal'
import { useCan } from '@/shared/hooks/useCan'
import { queryKeys } from '@/shared/lib/queryKeys'
import { formatFullName } from '@/shared/utils'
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

	const { data: scheduleData, isLoading: isLoadingSchedule } =
		useInvestorPaymentSchedule(id || '')

	const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false)
	const [initialPaymentValues, setInitialPaymentValues] = useState<{
		paymentDate: string
		amount: string
		investorId: string
		direction: 'CLIENT_TO_COMPANY' | 'COMPANY_TO_INVESTOR'
	} | null>(null)
	const [selectedDealId, setSelectedDealId] = useState<string | null>(null)

	useBreadcrumbs([
		'Рабочее пространство',
		'Инвесторы',
		investor
			? formatFullName(
					investor.lastName,
					investor.firstName,
					investor.middleName,
				)
			: '',
	])

	if (isLoading || !investor) {
		return (
			<div className='flex items-center justify-center min-h-[400px]'>
				<Spinner />
			</div>
		)
	}

	const handlePaymentClick = (
		payment: InvestorPaymentScheduleItem,
		dealId: string,
	) => {
		if (!payment.paymentId && payment.status !== 'paid' && isEmployee) {
			setSelectedDealId(dealId)
			setInitialPaymentValues({
				paymentDate: payment.dueDate,
				amount: payment.amount?.toString() || '',
				direction: 'COMPANY_TO_INVESTOR',
				investorId: investor?.id,
			})
			setIsPaymentModalOpen(true)
		} else if (payment.paymentId && payment.status === 'paid') {
			navigate(routes.payments.details(payment.paymentId))
		}
	}

	const handlePaymentSuccess = () => {
		if (id) {
			queryClient.invalidateQueries({
				queryKey: queryKeys.investors.paymentSchedule(id),
			})
		}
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

			{investor.dealInvestors.length > 0 && (
				<InvestorDetailsDeals deals={investor.dealInvestors} />
			)}

			{scheduleData && scheduleData.schedules.length > 0 && (
				<InvestorDetailsPaymentSchedule
					schedules={scheduleData.schedules}
					isLoading={isLoadingSchedule}
					onPaymentClick={handlePaymentClick}
				/>
			)}

			{isEmployee && (
				<PaymentFormModal
					isOpen={isPaymentModalOpen && !!selectedDealId}
					onClose={() => {
						setIsPaymentModalOpen(false)
						setInitialPaymentValues(null)
						setSelectedDealId(null)
					}}
					dealId={selectedDealId}
					initialValues={initialPaymentValues}
					onSuccess={handlePaymentSuccess}
				/>
			)}

			{isEmployee && (
				<DocumentFormModal
					isOpen={isDocModalOpen}
					onClose={() => setIsDocModalOpen(false)}
					preselectedEntity={{
						type: 'investor',
						id: investor.id,
						displayName: formatFullName(
							investor.lastName,
							investor.firstName,
							investor.middleName,
						),
					}}
					onSuccess={handleDocumentSuccess}
				/>
			)}
		</div>
	)
}
