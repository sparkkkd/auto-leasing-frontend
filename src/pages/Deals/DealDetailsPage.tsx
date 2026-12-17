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

import {
	useInvestorPaymentSchedule,
	type InvestorPaymentScheduleItem,
} from '@/entities/investor'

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

	const { data: investorScheduleData, isLoading: isLoadingInvestorSchedule } =
		useInvestorPaymentSchedule(deal?.investor.id || '')

	const dealSchedule = scheduleData?.schedules.find(
		(s) => s.dealId === deal!.id,
	)

	const investorDealSchedule = investorScheduleData?.schedules.find(
		(s) => s.dealId === deal!.id,
	)

	const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false)
	const [initialPaymentValues, setInitialPaymentValues] = useState<{
		paymentDate: string
		amount: string
		direction?: 'CLIENT_TO_COMPANY' | 'COMPANY_TO_INVESTOR'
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

	const handleInvestorPaymentClick = (payment: InvestorPaymentScheduleItem) => {
		if (!payment.paymentId && payment.status !== 'paid' && isEmployee) {
			setInitialPaymentValues({
				paymentDate: payment.dueDate,
				amount:
					payment.amount?.toString() ||
					investorDealSchedule?.monthlyPayment.toString() ||
					'',
				direction: 'COMPANY_TO_INVESTOR',
			})
			setIsPaymentModalOpen(true)
		} else if (payment.paymentId && payment.status === 'paid') {
			navigate(routes.payments.details(payment.paymentId))
		}
	}

	const handleAddInvestorOrClientPayment = (direction: PaymentDirection) => {
		setInitialPaymentValues({
			direction: direction,
			amount:
				direction === 'CLIENT_TO_COMPANY'
					? String(deal.monthlyPayment)
					: String(investorDealSchedule?.monthlyPayment || ''),
			paymentDate: '',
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
		if (deal?.client.id) {
			queryClient.invalidateQueries({
				queryKey: queryKeys.clients.paymentSchedule(deal.client.id),
			})
			queryClient.invalidateQueries({
				queryKey: queryKeys.clients.detail(deal.id),
			})
		}

		if (deal?.investor.id) {
			queryClient.invalidateQueries({
				queryKey: queryKeys.investors.paymentSchedule(deal.investor.id),
			})
			queryClient.invalidateQueries({
				queryKey: queryKeys.investors.detail(deal.investor.id),
			})
		}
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

		if (deal.investor.id) {
			queryClient.invalidateQueries({
				queryKey: queryKeys.investors.paymentSchedule(deal.investor.id),
			})
			queryClient.invalidateQueries({
				queryKey: queryKeys.investors.detail(deal.investor.id),
			})
		}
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

			{deal.documents && (
				<DocumentsSection
					documents={deal.documents}
					title='Документы сделки'
					canAdd={isEmployee}
					onAddDocument={() => setIsDocModalOpen(true)}
				/>
			)}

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

			{investorDealSchedule && (
				<DealDetailsInvestorPaymentSchedule
					schedule={investorDealSchedule}
					isLoading={isLoadingInvestorSchedule}
					onPaymentClick={handleInvestorPaymentClick}
				/>
			)}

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
