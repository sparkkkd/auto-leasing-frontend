import { Select } from '@/components/ui'
import { CAR_STATUS_OPTIONS } from '@/entities/car'
import type { CarStatus } from '@/entities/car/types'
import { useMediaQuery } from '@/shared/hooks'
import { cn } from '@/shared/utils'

interface CarsFiltersProps {
	className?: string
	status?: CarStatus
	onStatusChange: (status: CarStatus | undefined) => void
}

export const CarsFilters = ({
	className,
	status,
	onStatusChange,
}: CarsFiltersProps) => {
	const hasActiveFilters = status !== undefined

	const isMobile = useMediaQuery('(max-width: 768px)')

	return (
		<div className={cn('flex flex-wrap items-center gap-3', className)}>
			<div className='flex items-center gap-2'>
				<span className='text-sm font-medium text-muted'>Статус:</span>
				{!isMobile ? (
					<Select
						options={[{ value: '', label: 'Все' }, ...CAR_STATUS_OPTIONS]}
						value={status || ''}
						onChange={(value) =>
							onStatusChange((value as CarStatus) || undefined)
						}
						placeholder='Выберите статус...'
						isClearable={false}
						isSearchable={false}
						className='min-w-[204px]'
					/>
				) : (
					<select
						value={status || ''}
						onChange={(e) =>
							onStatusChange((e.target.value as CarStatus) || undefined)
						}
						className='px-3 py-1.5 text-sm bg-white border border-edge rounded-lg focus:outline-none focus:border-muted/50 transition-all'
					>
						<option value=''>Все</option>
						{CAR_STATUS_OPTIONS.map((option) => (
							<option key={option.value} value={option.value}>
								{option.label}
							</option>
						))}
					</select>
				)}
			</div>

			{hasActiveFilters && (
				<button
					type='button'
					onClick={() => onStatusChange(undefined)}
					className='text-xs text-muted hover:text-ink transition-colors cursor-pointer'
				>
					Сбросить фильтры
				</button>
			)}
		</div>
	)
}
