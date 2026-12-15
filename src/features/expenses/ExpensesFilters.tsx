import { Select } from '@/components/ui'
import { useCars } from '@/entities/car/hooks'
import { EXPENSE_TYPE_OPTIONS, type ExpenseType } from '@/entities/expense'
import { useMediaQuery } from '@/shared/hooks'
import { cn, formatCarName } from '@/shared/utils'
import { useMemo } from 'react'

interface ExpensesFiltersProps {
	className?: string
	type?: ExpenseType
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
	const isMobile = useMediaQuery('(max-width: 768px)')

	const { data: carsData } = useCars({ limit: 1000 })

	const carsOptions = useMemo(
		() =>
			(carsData?.data ?? []).map((c) => ({
				value: c.id,
				label: formatCarName(c),
			})),
		[carsData],
	)

	const hasActiveFilters = type !== undefined || carId !== undefined

	return (
		<div
			className={cn(
				'flex flex-wrap flex-col items-start gap-3 p-3 bg-wash/30 rounded-lg border border-edge',
				'sm:flex-row sm:items-center',
				className,
			)}
		>
			<div className='flex items-center gap-2 w-full sm:w-fit'>
				<span className='text-sm font-medium text-muted'>Тип:</span>

				<Select
					options={[{ value: '', label: 'Все' }, ...EXPENSE_TYPE_OPTIONS]}
					value={type || ''}
					onChange={(value) =>
						onTypeChange((value as ExpenseType) || undefined)
					}
					isClearable={false}
					isSearchable={false}
					className={cn(
						'py-[6.5px] ml-8 min-w-[248px]',
						'sm:ml-0',
						'md:min-w-[230px] md:py-0',
						'max-[360px]:min-w-0',
					)}
					useNative={isMobile}
				/>
			</div>

			{(type === 'CAR' || !type) && (
				<div className='flex items-center gap-2 w-full sm:w-fit'>
					<span className='text-sm font-medium text-muted'>Машина:</span>
					<Select
						options={[{ value: '', label: 'Все' }, ...carsOptions]}
						value={carId || ''}
						onChange={(value) => onCarChange(value || undefined)}
						isClearable={false}
						isSearchable={true}
						className={cn(
							'py-[6.5px] min-w-[248px] w-full',
							'md:min-w-[230px] md:py-0',
							'max-[360px]:min-w-0',
						)}
						isMobile={isMobile}
					/>
				</div>
			)}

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
