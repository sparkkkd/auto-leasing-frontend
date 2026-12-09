import { useCars } from '@/entities/car/hooks'
import { EXPENSE_TYPE_OPTIONS, type ExpenseType } from '@/entities/expense'
import { cn } from '@/shared/utils'

interface ExpensesFiltersProps {
	className?: string
	type?: string
	carId?: string
	onTypeChange: (value: ExpenseType | undefined) => void
	onCarChange: (value: string | undefined) => void
	onReset: () => void
}

export const ExpensesFilters = ({
	className,
	type,
	carId,
	onTypeChange,
	onCarChange,
	onReset,
}: ExpensesFiltersProps) => {
	const { data: carsData } = useCars({ limit: 1000 })
	const cars = carsData?.data ?? []

	const hasActiveFilters = type !== undefined || carId !== undefined

	return (
		<div
			className={cn(
				'flex flex-wrap items-center gap-3 p-3 bg-wash/30 rounded-lg border border-edge',
				className,
			)}
		>
			{/* Тип расхода */}
			<div className='flex items-center gap-2'>
				<span className='text-sm font-medium text-muted'>Тип:</span>
				<select
					value={type || ''}
					onChange={(e) =>
						onTypeChange((e.target.value as ExpenseType) || undefined)
					}
					className='px-3 py-1.5 text-sm bg-white border border-edge rounded-lg focus:outline-none focus:border-muted/50 transition-all'
				>
					<option value=''>Все</option>

					{EXPENSE_TYPE_OPTIONS.map(({ label, value }) => (
						<option key={value} value={value}>
							{label}
						</option>
					))}
				</select>
			</div>

			{/* Машина (только для типа CAR) */}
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
