import { Button, Card } from '@/components/ui'
import type { DealPayment } from '@/entities/deal/types'
import type { PaymentDirection } from '@/entities/payment'
import { DealDetailsPaymentCards } from '@/features/deals/deals-details/DealDetailsPaymentCards'
import { DealDetailsPaymentTable } from '@/features/deals/deals-details/DealDetailsPaymentTable'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'

interface DealDetailsPaymentsProps {
	payments: DealPayment[]
	onAddPayment?: (direction: PaymentDirection) => void
	canAdd?: boolean
}

type FilterDirection = PaymentDirection | 'ALL'

const FILTER_OPTIONS: { value: FilterDirection; label: string }[] = [
	{ value: 'ALL', label: 'Все' },
	{ value: 'CLIENT_TO_COMPANY', label: 'От клиента' },
	{ value: 'COMPANY_TO_INVESTOR', label: 'Инвестору' },
]

export const DealDetailsPayments = ({
	payments,
	canAdd,
	onAddPayment,
}: DealDetailsPaymentsProps) => {
	const navigate = useNavigate()

	const [filter, setFilter] = useState<FilterDirection>('ALL')

	const filteredPayments = useMemo(() => {
		if (filter === 'ALL') return payments
		return payments.filter((p) => p.direction === filter)
	}, [payments, filter])

	if (payments.length === 0) {
		return (
			<Card className='p-4 md:p-6'>
				<div className='flex flex-col gap-4 items-start md:flex-row md:justify-between'>
					<div>
						<h2 className='text-lg font-semibold mb-4'>История платежей</h2>
						<div className='text-sm text-muted'>Платежи пока не поступали</div>
					</div>
					{canAdd && onAddPayment && (
						<div className='flex gap-x-2 w-fit'>
							<Button
								variant='info'
								size='sm'
								onClick={() => onAddPayment('COMPANY_TO_INVESTOR')}
							>
								+ инвестору
							</Button>
							<Button
								variant='success'
								size='sm'
								onClick={() => onAddPayment('CLIENT_TO_COMPANY')}
							>
								+ от клиента
							</Button>
						</div>
					)}
				</div>
			</Card>
		)
	}

	return (
		<Card className='p-4 md:p-0'>
			<div className='md:p-4'>
				<h2 className='text-lg font-semibold'>История платежей</h2>
			</div>

			<div className='my-4 md:px-4 md:mt-0 flex flex-col  gap-y-4 md:flex-row md:justify-between md:gap-y-0'>
				<div className='flex gap-2'>
					{FILTER_OPTIONS.map((option) => (
						<Button
							key={option.value}
							size='sm'
							variant={filter === option.value ? 'primary' : 'outline'}
							onClick={() => setFilter(option.value)}
						>
							{option.label}
						</Button>
					))}
				</div>

				{canAdd && onAddPayment && (
					<div className='flex gap-x-2 w-fit'>
						<Button
							variant='info'
							size='sm'
							onClick={() => onAddPayment('COMPANY_TO_INVESTOR')}
						>
							+ инвестору
						</Button>
						<Button
							variant='success'
							size='sm'
							onClick={() => onAddPayment('CLIENT_TO_COMPANY')}
						>
							+ от клиента
						</Button>
					</div>
				)}
			</div>
			<div className='overflow-x-auto'>
				<DealDetailsPaymentTable
					className='hidden md:table'
					payments={filteredPayments}
					onClick={navigate}
				/>

				<DealDetailsPaymentCards
					className='md:hidden'
					payments={filteredPayments}
					onClick={navigate}
				/>
			</div>
		</Card>
	)
}
