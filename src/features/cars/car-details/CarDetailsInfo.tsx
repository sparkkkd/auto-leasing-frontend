import { Card } from '@/components/ui'
import type { CarDetails } from '@/entities/car/types'
import { formatCurrency } from '@/shared/utils'

interface CarDetailsInfoProps {
	car: CarDetails
}

export const CarDetailsInfo = ({ car }: CarDetailsInfoProps) => {
	return (
		<Card className='p-4 md:p-6'>
			<h2 className='text-lg font-semibold mb-4'>Финансы и информация</h2>
			<div className='space-y-4'>
				<div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
					<div>
						<div className='text-xs font-medium text-muted uppercase tracking-wider mb-1'>
							Цена покупки
						</div>
						<div className='text-sm font-medium'>
							{formatCurrency(car.purchasePrice)}
						</div>
					</div>
					<div>
						<div className='text-xs font-medium text-muted uppercase tracking-wider mb-1'>
							Цена продажи
						</div>
						<div className='text-sm font-medium text-accent'>
							{formatCurrency(car.sellingPrice)}
						</div>
					</div>
				</div>

				{car.showroom && (
					<div>
						<div className='text-xs font-medium text-muted uppercase tracking-wider mb-1'>
							Салон / Место покупки
						</div>
						<div className='text-sm'>{car.showroom}</div>
					</div>
				)}

				{car.comments && (
					<div>
						<div className='text-xs font-medium text-muted uppercase tracking-wider mb-1'>
							Комментарии
						</div>
						<div className='text-sm whitespace-pre-wrap'>{car.comments}</div>
					</div>
				)}

				{car.notes.length > 0 && (
					<div>
						<div className='text-xs font-medium text-muted uppercase tracking-wider mb-2'>
							Заметки
						</div>
						<ul className='space-y-2'>
							{car.notes.map((note, index) => (
								<li
									key={index}
									className='text-sm bg-wash/50 p-2 rounded border border-edge'
								>
									<span className='text-muted'>{index + 1}.</span> {note}
								</li>
							))}
						</ul>
					</div>
				)}
			</div>
		</Card>
	)
}
