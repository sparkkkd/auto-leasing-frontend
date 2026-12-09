import { useCars } from '@/entities/car/hooks'
import { useDeals } from '@/entities/deal/hooks'
import { DOCUMENT_TYPE_OPTIONS, type DocumentType } from '@/entities/document'
import { cn } from '@/shared/utils'

interface DocumentsFiltersProps {
	className?: string
	type?: string
	carId?: string
	dealId?: string
	onTypeChange: (value: DocumentType) => void
	onCarChange: (value: string | undefined) => void
	onDealChange: (value: string | undefined) => void
	onReset: () => void
}

export const DocumentsFilters = ({
	className,
	type,
	carId,
	dealId,
	onTypeChange,
	onCarChange,
	onDealChange,
	onReset,
}: DocumentsFiltersProps) => {
	const { data: carsData } = useCars({ limit: 1000 })
	const { data: dealsData } = useDeals({ limit: 1000 })

	const cars = carsData?.data ?? []
	const deals = dealsData?.data ?? []

	const hasActiveFilters =
		type !== undefined || carId !== undefined || dealId !== undefined

	return (
		<div
			className={cn(
				'flex flex-wrap items-center gap-3 p-3 bg-wash/30 rounded-lg border border-edge',
				className,
			)}
		>
			<div className='flex items-center gap-2'>
				<span className='text-sm font-medium text-muted'>Тип:</span>
				<select
					value={type || ''}
					onChange={(e) =>
						onTypeChange((e.target.value as DocumentType) || undefined)
					}
					className='px-3 py-1.5 text-sm bg-white border border-edge rounded-lg focus:outline-none focus:border-muted/50 transition-all'
				>
					<option value=''>Все</option>

					{DOCUMENT_TYPE_OPTIONS.map(({ value, label }) => (
						<option key={value} value={value}>
							{label}
						</option>
					))}
				</select>
			</div>

			<div className='flex items-center gap-2'>
				<span className='text-sm font-medium text-muted'>Машина:</span>
				<select
					value={carId || ''}
					onChange={(e) => onCarChange(e.target.value || undefined)}
					className='px-3 py-1.5 text-sm bg-white border border-edge rounded-lg focus:outline-none focus:border-muted/50 transition-all min-w-[200px]'
				>
					<option value=''>Все</option>
					{cars.map((car) => (
						<option key={car.id} value={car.id}>
							{car.make} {car.model} {car.licensePlate || ''}
						</option>
					))}
				</select>
			</div>

			<div className='flex items-center gap-2'>
				<span className='text-sm font-medium text-muted'>Сделка:</span>
				<select
					value={dealId || ''}
					onChange={(e) => onDealChange(e.target.value || undefined)}
					className='px-3 py-1.5 text-sm bg-white border border-edge rounded-lg focus:outline-none focus:border-muted/50 transition-all min-w-[200px]'
				>
					<option value=''>Все</option>
					{deals.map((deal) => (
						<option key={deal.id} value={deal.id}>
							{deal.contractNumber}
						</option>
					))}
				</select>
			</div>

			{hasActiveFilters && (
				<button
					type='button'
					onClick={onReset}
					className='text-xs text-muted hover:text-ink transition-colors cursor-pointer ml-auto'
				>
					Сбросить фильтры
				</button>
			)}
		</div>
	)
}
