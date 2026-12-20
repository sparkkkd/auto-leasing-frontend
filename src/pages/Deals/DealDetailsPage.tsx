import { useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

import {
	useClientPaymentSchedule,
	type PaymentScheduleItem,
} from '@/entities/client'
import { useDealById } from '@/entities/deal/hooks'
import { useBreadcrumbs } from '@/shared/hooks'
import { useCan } from '@/shared/hooks/useCan'
import { queryKeys } from '@/shared/lib/queryKeys'
import { routes } from '@/shared/routes'

import { type InvestorPaymentScheduleItem } from '@/entities/investor'

import { Spinner } from '@/components/ui'
import { BackButton } from '@/components/ui/BackButton'

import { DealDetailsContractScans } from '@/features/deals/deals-details/DealDetailsContractScans'
import { DealDetailsFinance } from '@/features/deals/deals-details/DealDetailsFinance'
import { DealDetailsHeader } from '@/features/deals/deals-details/DealDetailsHeader'
import { DealDetailsInvestorPaymentSchedule } from '@/features/deals/deals-details/DealDetailsInvestorPaymentSchedule'
import { DealDetailsParties } from '@/features/deals/deals-details/DealDetailsParties'
import { DealDetailsPayments } from '@/features/deals/deals-details/DealDetailsPayments'
import { DealDetailsPaymentSchedule } from '@/features/deals/deals-details/DealDetailsPaymentSchedule'
import { DocumentsSection } from '@/features/documents/DocumentsSection'
import { DocumentFormModal } from '@/features/documents/modal/DocumentFormModal'
import { PaymentFormModal } from '@/features/payments/modal/PaymentFormModal'

import type { PaymentDirection } from '@/entities/payment'
import { DealDetailsCommentsNotes } from '@/features/deals/deals-details/DealDetailsCommentsNotes'
import { DealDetailsContracts } from '@/features/deals/deals-details/DealDetailsContracts'
import { formatFullName } from '@/shared/utils'

export const DealDetailsPage = () => {
	const navigate = useNavigate()
	const queryClient = useQueryClient()

	const { can } = useCan()
	const isEmployee = can(['MANAGER', 'ADMIN'])

	const [isDocModalOpen, setIsDocModalOpen] = useState(false)

	const { id } = useParams<{ id: string }>()
	const { data: deal, isLoading } = useDealById(id || '')

	const { data: scheduleData, isLoading: isLoadingSchedule } =
		useClientPaymentSchedule(deal?.client.id || '')

	const dealSchedule = scheduleData?.schedules.find(
		(s) => s.dealId === deal!.id,
	)

	const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false)
	const [initialPaymentValues, setInitialPaymentValues] = useState<{
		paymentDate: string
		amount: string
		direction?: 'CLIENT_TO_COMPANY' | 'COMPANY_TO_INVESTOR'
		investorId?: string
	} | null>(null)

	useBreadcrumbs([
		'Рабочее пространство',
		'Сделки',
		deal ? `${deal.contractNumber}` : '',
	])

	if (isLoading || !deal) {
		return (
			<div className='flex items-center justify-center min-h-[400px]'>
				<Spinner />
			</div>
		)
	}

	const handlePaymentClick = (payment: PaymentScheduleItem) => {
		if (!payment.paymentId && payment.status !== 'paid' && isEmployee) {
			setInitialPaymentValues({
				paymentDate: payment.dueDate,
				amount: payment.amount?.toString() || deal!.monthlyPayment.toString(),
			})
			setIsPaymentModalOpen(true)
		} else if (payment.paymentId && payment.status == 'paid') {
			navigate(routes.payments.details(payment.paymentId))
		} else {
			return
		}
	}

	const handleInvestorPaymentClick = (
		payment: InvestorPaymentScheduleItem,
		investorId: string,
	) => {
		if (!payment.paymentId && payment.status !== 'paid' && isEmployee) {
			setInitialPaymentValues({
				paymentDate: payment.dueDate,
				amount: payment.amount?.toString() || '',
				direction: 'COMPANY_TO_INVESTOR',
				investorId,
			})
			setIsPaymentModalOpen(true)
		} else if (payment.paymentId && payment.status === 'paid') {
			navigate(routes.payments.details(payment.paymentId))
		}
	}

	const handleAddInvestorOrClientPayment = (
		direction: PaymentDirection,
		investorId?: string,
	) => {
		setInitialPaymentValues({
			direction: direction,
			amount:
				direction === 'CLIENT_TO_COMPANY' ? String(deal.monthlyPayment) : '',
			paymentDate: '',
			investorId,
		})
		setIsPaymentModalOpen(true)
	}

	const handleDocumentSuccess = () => {
		if (deal.id) {
			queryClient.invalidateQueries({
				queryKey: queryKeys.clients.detail(deal.id),
			})
			queryClient.invalidateQueries({ queryKey: queryKeys.documents.lists() })
		}
	}

	const handlePaymentSuccess = () => {
		queryClient.invalidateQueries({
			queryKey: queryKeys.deals.investorSchedules(deal.id),
		})

		if (deal?.client.id) {
			queryClient.invalidateQueries({
				queryKey: queryKeys.clients.paymentSchedule(deal.client.id),
			})
			queryClient.invalidateQueries({
				queryKey: queryKeys.clients.detail(deal.id),
			})
		}

		deal.dealInvestors.forEach((di) => {
			queryClient.invalidateQueries({
				queryKey: queryKeys.investors.paymentSchedule(di.investor.id),
			})
			queryClient.invalidateQueries({
				queryKey: queryKeys.investors.detail(di.investor.id),
			})
		})
	}

	const handleDealUpdateSuccess = () => {
		if (deal.client.id) {
			queryClient.invalidateQueries({
				queryKey: queryKeys.clients.paymentSchedule(deal.client.id),
			})
			queryClient.invalidateQueries({
				queryKey: queryKeys.clients.detail(deal.client.id),
			})
		}

		if (deal?.client.id) {
			queryClient.invalidateQueries({
				queryKey: queryKeys.clients.paymentSchedule(deal.client.id),
			})
		}

		deal.dealInvestors.forEach((di) => {
			queryClient.invalidateQueries({
				queryKey: queryKeys.investors.paymentSchedule(di.investor.id),
			})
			queryClient.invalidateQueries({
				queryKey: queryKeys.investors.detail(di.investor.id),
			})
		})
	}

	return (
		<div className='space-y-6'>
			<BackButton onClick={() => navigate(routes.deals.list)} />
			<DealDetailsHeader
				deal={deal}
				navigate={() => navigate(routes.deals.list)}
				onDealUpdateSuccess={handleDealUpdateSuccess}
			/>
			<DealDetailsFinance deal={deal} />
			<DealDetailsParties deal={deal} />

			<DealDetailsContractScans deal={deal} />

			<DealDetailsContracts
				dealId={deal.id}
				investors={deal.dealInvestors.map((di) => ({
					id: di.investor.id,
					fullName: formatFullName(
						di.investor.lastName,
						di.investor.firstName,
						di.investor.middleName,
					),
				}))}
				contractNumber={deal.contractNumber}
			/>

			{deal.documents && (
				<DocumentsSection
					documents={deal.documents}
					title='Документы сделки'
					canAdd={isEmployee}
					onAddDocument={() => setIsDocModalOpen(true)}
				/>
			)}

			<DealDetailsCommentsNotes comments={deal.comments} notes={deal.notes} />

			<DealDetailsPayments
				payments={deal.payments}
				onAddPayment={handleAddInvestorOrClientPayment}
				canAdd={isEmployee}
			/>

			{dealSchedule && (
				<DealDetailsPaymentSchedule
					schedule={dealSchedule}
					isLoading={isLoadingSchedule}
					onPaymentClick={handlePaymentClick}
				/>
			)}

			<DealDetailsInvestorPaymentSchedule
				dealId={deal.id}
				dealInvestors={deal.dealInvestors}
				onPaymentClick={handleInvestorPaymentClick}
				onAddPayment={handleAddInvestorOrClientPayment}
				canAdd={isEmployee}
			/>

			{isEmployee && (
				<PaymentFormModal
					isOpen={isPaymentModalOpen}
					onClose={() => {
						setIsPaymentModalOpen(false)
						setInitialPaymentValues(null)
					}}
					dealId={deal.id}
					initialValues={initialPaymentValues}
					onSuccess={handlePaymentSuccess}
				/>
			)}

			{isEmployee && (
				<DocumentFormModal
					isOpen={isDocModalOpen}
					onClose={() => setIsDocModalOpen(false)}
					preselectedEntity={{
						type: 'deal',
						id: deal.id,
						displayName: deal.contractNumber,
					}}
					onSuccess={handleDocumentSuccess}
				/>
			)}
		</div>
	)
}
