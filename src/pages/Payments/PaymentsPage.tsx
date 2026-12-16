import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { usePayments } from '@/entities/payment/hooks'
import { useMediaQuery } from '@/shared/hooks'
import { useCan } from '@/shared/hooks/useCan'
import { cn } from '@/shared/utils'

import { Badge, Button, Card, Pagination } from '@/components/ui'
import { PaymentsCards } from '@/features/payments/PaymentsCards'
import { PaymentsFilters } from '@/features/payments/PaymentsFilters'
import { PaymentsTable } from '@/features/payments/PaymentsTable'
import { PaymentFormModal } from '@/features/payments/modal/PaymentFormModal'

import { RefreshButton } from '@/components/ui/RefreshButton'
import type { PaymentDirection } from '@/entities/payment'

const LIMIT = 15

export const PaymentsPage = () => {
	const isMobile = useMediaQuery('(max-width: 767px)')

	const { can } = useCan()
	const isEmployee = can(['MANAGER', 'ADMIN'])

	const navigate = useNavigate()
	const [currentPage, setCurrentPage] = useState(1)

	const [isFormOpen, setIsFormOpen] = useState(false)

	const [selectedDirection, setSelectedDirection] = useState<PaymentDirection>()
	const [selectedDealId, setSelectedDealId] = useState<string | undefined>()
	const [dateFrom, setDateFrom] = useState<string | undefined>()
	const [dateTo, setDateTo] = useState<string | undefined>()

	const { data, isLoading, isFetching, isPlaceholderData, refetch } =
		usePayments({
			page: currentPage,
			limit: LIMIT,
			direction: selectedDirection,
			dealId: selectedDealId,
			dateFrom,
			dateTo,
		})

	const payments = data?.data ?? []
	const totalItems = data?.total ?? 0
	const totalPages = data?.totalPages ?? 1

	const handleDirectionChange = (value: PaymentDirection | undefined) => {
		setSelectedDirection(value)
		setCurrentPage(1)
	}

	const handleDealChange = (value: string | undefined) => {
		setSelectedDealId(value)
		setCurrentPage(1)
	}

	const handleDateFromChange = (value: string | undefined) => {
		setDateFrom(value)
		setCurrentPage(1)
	}

	const handleDateToChange = (value: string | undefined) => {
		setDateTo(value)
		setCurrentPage(1)
	}

	const handleReset = () => {
		setSelectedDirection(undefined)
		setSelectedDealId(undefined)
		setDateFrom(undefined)
		setDateTo(undefined)
		setCurrentPage(1)
	}

	const handlePageChange = (page: number) => {
		setCurrentPage(page)
		window.scrollTo({ top: 0, behavior: 'smooth' })
	}

	return (
		<div>
			<div className={cn('flex items-center gap-x-2', 'lg:justify-between')}>
				<h1 className='ml-1 text-2xl font-semibold'>Платежи</h1>
				<Badge
					variant='default'
					className={cn(
						'px-2 py-0.5 border border-edge translate-y-[3px]',
						'lg:translate-y-[3.4px]',
					)}
				>
					{totalItems}
				</Badge>
			</div>

			<PaymentsFilters
				direction={selectedDirection}
				dealId={selectedDealId}
				dateFrom={dateFrom}
				dateTo={dateTo}
				onDirectionChange={handleDirectionChange}
				onDealChange={handleDealChange}
				onDateFromChange={handleDateFromChange}
				onDateToChange={handleDateToChange}
				onReset={handleReset}
			/>

			<div className='mb-2 flex items-end justify-between'>
				{isEmployee && (
					<Button
						className='text-white text-sm'
						onClick={() => setIsFormOpen(true)}
					>
						Новый платеж
					</Button>
				)}

				<RefreshButton
					className='ml-auto'
					onClick={() => refetch()}
					isLoading={isLoading}
				/>
			</div>

			<Card padding='none' isClean={isMobile}>
				<PaymentsTable
					className='hidden md:table'
					payments={payments}
					isLoading={isLoading}
					isFetching={isFetching}
					isPlaceholderData={isPlaceholderData}
					onClick={navigate}
				/>

				<PaymentsCards
					className='md:hidden'
					payments={payments}
					isLoading={isLoading}
					isFetching={isFetching}
					isPlaceholderData={isPlaceholderData}
					onClick={navigate}
				/>
			</Card>

			<Pagination
				currentPage={currentPage}
				totalPages={totalPages}
				totalItems={totalItems}
				limit={LIMIT}
				onPageChange={handlePageChange}
			/>

			{isEmployee && (
				<PaymentFormModal
					isOpen={isFormOpen}
					onClose={() => setIsFormOpen(false)}
				/>
			)}
		</div>
	)
}
