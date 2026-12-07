import { Badge, BaseSkeleton, Card } from '@/components/ui'
import { CAR_STATUS_MAP } from '@/entities/car'
import type { CarListItem } from '@/entities/car/types'
import { routes } from '@/shared/routes'
import { cn, formatCurrency } from '@/shared/utils'

interface CarsCardsProps {
	className?: string
	cars: CarListItem[]
	isLoading: boolean
	isFetching: boolean
	isPlaceholderData?: boolean
	onClick: (id: string) => void
}

export const CarsCards = ({
	className,
	cars,
	isLoading,
	isFetching,
	onClick,
}: CarsCardsProps) => {
	if (!isLoading && cars.length === 0) {
		return (
			<div className='p-8 text-center text-muted md:hidden'>
				Автомобили не найдены
			</div>
		)
	}

	return (
		<div
			className={cn(
				'divide-y divide-edge space-y-4',
				isFetching && 'opacity-50 pointer-events-none',
				className,
			)}
		>
			{isLoading
				? Array.from({ length: 5 }).map((_, i) => (
						<div key={i} className='p-4 space-y-3'>
							<BaseSkeleton className='w-3/4 h-5' />
							<BaseSkeleton className='w-1/2 h-4' />
							<div className='flex gap-2'>
								<BaseSkeleton className='w-16 h-5' />
								<BaseSkeleton className='w-20 h-5' />
							</div>
						</div>
					))
				: cars.map((car) => (
						<CarCard
							key={car.id}
							car={car}
							isFetching={isFetching}
							onClick={onClick}
						/>
					))}
		</div>
	)
}

interface CarCardProps {
	car: CarListItem
	isFetching: boolean
	onClick: (id: string) => void
}

const CarCard = ({ car, isFetching, onClick }: CarCardProps) => {
	return (
		<Card
			className={cn(
				'p-4 hover:bg-wash/50 active:bg-wash transition-colors cursor-pointer',
				isFetching && 'opacity-50 pointer-events-none',
			)}
			onClick={() => onClick(routes.cars.details(car.id))}
		>
			<div className='flex items-start justify-between gap-x-3'>
				<div className='min-w-0 flex-1'>
					<div className='text-base font-semibold text-ink truncate'>
						{car.make} {car.model} {car.year}
					</div>
					<div className='text-sm text-muted mt-1 font-mono'>
						{car.licensePlate || 'Без номера'}
					</div>
				</div>
				<Badge variant={CAR_STATUS_MAP[car.status]?.variant || 'default'}>
					{CAR_STATUS_MAP[car.status]?.label || car.status}
				</Badge>
			</div>

			<div className='mt-3 pt-3 border-t border-edge space-y-2'>
				<div className='flex justify-between text-sm'>
					<span className='text-muted'>Клиент:</span>
					<span className='text-ink truncate max-w-[60%]'>
						{car.client
							? `${car.client.lastName} ${car.client.firstName}`
							: '—'}
					</span>
				</div>
				<div className='flex justify-between text-sm font-medium'>
					<span className='text-muted'>Цена продажи:</span>
					<span className='text-ink'>{formatCurrency(car.sellingPrice)}</span>
				</div>
			</div>
		</Card>
	)
}
