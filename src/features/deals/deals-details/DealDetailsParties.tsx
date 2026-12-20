import { Card } from '@/components/ui'
import type { DealDetails } from '@/entities/deal/types'
import { INVESTOR_TYPE_MAP } from '@/entities/investor'
import { routes } from '@/shared/routes'
import { formatFullName, formatPhone } from '@/shared/utils'
import { Link } from 'react-router-dom'

interface DealDetailsPartiesProps {
	deal: DealDetails
}

export const DealDetailsParties = ({ deal }: DealDetailsPartiesProps) => {
	const clientName = `${deal.client.lastName} ${deal.client.firstName}`

	return (
		<Card className='p-4 md:p-6'>
			<h2 className='text-lg font-semibold mb-4'>Участники сделки</h2>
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
						{deal.car.licensePlate || 'Без номера'} /{' '}
						{deal.car.vin || 'Без VIN'}
					</div>
				</Link>

				<div className='p-4 border border-edge rounded-lg hover:bg-wash/50 transition-colors'>
					<div className='text-xs font-medium text-muted uppercase mb-2'>
						Инвесторы ({deal.dealInvestors.length})
					</div>
					<div className='space-y-2'>
						{deal.dealInvestors.map((di) => (
							<Link
								key={di.investor.id}
								to={routes.investors.details(di.investor.id)}
								className='block group'
							>
								<div className='text-sm font-semibold text-accent group-hover:underline'>
									{formatFullName(
										di.investor.lastName,
										di.investor.firstName,
										di.investor.middleName,
									)}
								</div>
								<div className='text-xs text-muted mt-0.5'>
									{INVESTOR_TYPE_MAP[di.investor.type]?.label ||
										di.investor.type}
								</div>
							</Link>
						))}
					</div>
				</div>
			</div>
		</Card>
	)
}
