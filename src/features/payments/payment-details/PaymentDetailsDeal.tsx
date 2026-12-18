import { Link } from 'react-router-dom'

import { Card } from '@/components/ui'
import { INVESTOR_TYPE_MAP } from '@/entities/investor'
import type { PaymentDetails } from '@/entities/payment/types'
import { routes } from '@/shared/routes'
import { formatCurrency, formatFullName, formatPhone } from '@/shared/utils'

interface PaymentDetailsDealProps {
	payment: PaymentDetails
}

export const PaymentDetailsDeal = ({ payment }: PaymentDetailsDealProps) => {
	const { deal } = payment
	const clientName = `${deal.client.lastName} ${deal.client.firstName}`

	return (
		<Card>
			<h2 className='text-lg font-semibold mb-2'>Сделка </h2>
			<Link
				to={routes.deals.details(payment.deal.id)}
				className='mb-4 inline-block text-accent font-medium hover:text-accent/80 transition-colors duration-200'
			>
				{payment.deal.contractNumber}
			</Link>

			<div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
				<Link
					to={routes.clients.details(deal.client.id)}
					className='p-4 border border-edge rounded-lg hover:bg-wash/50 transition-colors group'
				>
					<div className='text-xs font-medium text-muted uppercase mb-1'>
						Клиент
					</div>
					<div className='text-sm font-semibold text-accent group-hover:underline'>
						{clientName}
					</div>
					<div className='text-xs text-muted mt-1'>
						{formatPhone(deal.client.phone)}
					</div>
				</Link>

				<Link
					to={routes.cars.details(deal.car.id)}
					className='p-4 border border-edge rounded-lg hover:bg-wash/50 transition-colors group'
				>
					<div className='text-xs font-medium text-muted uppercase mb-1'>
						Автомобиль
					</div>
					<div className='text-sm font-semibold text-accent group-hover:underline'>
						{deal.car.make} {deal.car.model} {deal.car.year}
					</div>
					<div className='text-xs text-muted mt-1 font-mono'>
						{deal.car.licensePlate || 'Без номера'} |{' '}
						{deal.car.vin || 'Без VIN'}
					</div>
				</Link>

				<div className='p-4 border border-edge rounded-lg hover:bg-wash/50 transition-colors group'>
					<div className='text-xs font-medium text-muted uppercase mb-1'>
						{deal.dealInvestors.length > 1 ? 'Инвесторы' : 'Инвестор'}
					</div>
					<div className='flex flex-col gap-y-1'>
						{deal.dealInvestors.map((i) => (
							<Link to={routes.investors.details(i.investor.id)}>
								<div className='text-sm font-semibold text-accent hover:underline'>
									{formatFullName(
										i.investor.lastName,
										i.investor.firstName,
										i.investor.middleName,
									)}
								</div>
								<div className='text-xs text-muted mt-0.5'>
									{INVESTOR_TYPE_MAP[i.investor.type].label}
								</div>
							</Link>
						))}
					</div>
				</div>
			</div>

			<div className='mt-4 pt-4 border-t border-edge grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm'>
				<div>
					<span className='text-muted'>Цена покупки:</span>{' '}
					<span className='font-medium'>
						{formatCurrency(deal.car.purchasePrice)}
					</span>
				</div>
				<div>
					<span className='text-muted'>Цена продажи:</span>{' '}
					<span className='font-medium'>
						{formatCurrency(deal.car.sellingPrice)}
					</span>
				</div>
				<div>
					<span className='text-muted'>Комментарий к сделке: </span>
					<span>{deal.comments || '—'}</span>
				</div>
			</div>
		</Card>
	)
}
