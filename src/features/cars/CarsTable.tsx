import { Badge, BaseSkeleton } from '@/components/ui'
import { CAR_STATUS_MAP } from '@/entities/car'
import type { CarListItem } from '@/entities/car/types'
import { routes } from '@/shared/routes'
import { cn, formatCurrency } from '@/shared/utils'

interface CarsTableProps {
	className?: string
	cars: CarListItem[]
	isLoading: boolean
	isFetching: boolean
	onClick: (id: string) => void
}

export const CarsTable = ({
	className,
	cars,
	isLoading,
	isFetching,
	onClick,
}: CarsTableProps) => {
	if (!isLoading && cars.length === 0) {
		return (
			<div className='p-8 text-center text-muted'>Автомобили не найдены</div>
		)
	}

	return (
		<table
			className={cn(
				'w-full border-separate border-spacing-0 border border-edge rounded-lg overflow-hidden',
				className,
			)}
		>
			<thead>
				<tr className='bg-wash border-b border-edge'>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/4'>
						Автомобиль
					</th>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/5'>
						Гос. номер / VIN
					</th>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/6'>
						Статус
					</th>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/5'>
						Клиент
					</th>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/5'>
						Цена продажи
					</th>
				</tr>
			</thead>
			<tbody>
				{isLoading
					? Array.from({ length: 5 }).map((_, i) => (
							<tr key={i} className='border-b border-edge'>
								<td className='py-3 px-4'>
									<BaseSkeleton className='w-32 h-4' />
								</td>
								<td className='py-3 px-4'>
									<BaseSkeleton className='w-28 h-4' />
								</td>
								<td className='py-3 px-4'>
									<BaseSkeleton className='w-24 h-4' />
								</td>
								<td className='py-3 px-4'>
									<BaseSkeleton className='w-32 h-4' />
								</td>
								<td className='py-3 px-4'>
									<BaseSkeleton className='w-24 h-4' />
								</td>
							</tr>
						))
					: cars.map((car) => (
							<CarRow
								key={car.id}
								car={car}
								isFetching={isFetching}
								onClick={onClick}
							/>
						))}
			</tbody>
		</table>
	)
}

interface CarRowProps {
	car: CarListItem
	isFetching: boolean
	onClick: (id: string) => void
}

const CarRow = ({ car, isFetching, onClick }: CarRowProps) => {
	return (
		<tr
			key={car.id}
			className={cn(
				'border-b border-edge last:border-b-0 hover:bg-wash/50 transition-colors cursor-pointer',
				isFetching && 'opacity-50 pointer-events-none',
			)}
			onClick={() => onClick(routes.cars.details(car.id))}
		>
			<td className='py-3 px-4'>
				<div className='text-sm font-medium text-ink'>
					{car.make} {car.model}
				</div>
				<div className='text-xs text-muted'>
					{car.year} г. · {car.color || 'Цвет не указан'}
				</div>
			</td>
			<td className='py-3 px-4 text-sm text-ink'>
				{car.licensePlate ? (
					<div className='font-mono'>{car.licensePlate}</div>
				) : (
					<div className='text-muted'>Нет</div>
				)}
				{car.vin && (
					<div className='text-xs text-muted font-mono'>{car.vin}</div>
				)}
			</td>
			<td className='py-3 px-4'>
				<Badge variant={CAR_STATUS_MAP[car.status]?.variant || 'default'}>
					{CAR_STATUS_MAP[car.status]?.label || car.status}
				</Badge>
			</td>
			<td className='py-3 px-4 text-sm text-ink'>
				{car.client ? `${car.client.lastName} ${car.client.firstName}` : '—'}
			</td>
			<td className='py-3 px-4 text-sm font-medium text-ink'>
				{formatCurrency(car.sellingPrice)}
			</td>
		</tr>
	)
}
