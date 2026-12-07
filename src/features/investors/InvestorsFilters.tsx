import { INVESTOR_TYPE_MAP } from '@/entities/investor'
import type { InvestorType } from '@/entities/investor/types'
import { cn } from '@/shared/utils'

interface InvestorsFiltersProps {
	className?: string
	type?: InvestorType
	onTypeChange: (type: InvestorType | undefined) => void
}

export const InvestorsFilters = ({
	className,
	type,
	onTypeChange,
}: InvestorsFiltersProps) => {
	const hasActiveFilters = type !== undefined

	return (
		<div className={cn('flex flex-wrap items-center gap-3', className)}>
			<div className='flex items-center gap-2'>
				<span className='text-sm font-medium text-muted'>Тип:</span>
				<select
					value={type || ''}
					onChange={(e) =>
						onTypeChange((e.target.value as InvestorType) || undefined)
					}
					className='px-3 py-1.5 text-sm bg-white border border-edge rounded-lg focus:outline-none focus:ring-transparent focus:border-muted/50 transition-all'
				>
					<option value=''>Все</option>
					{Object.entries(INVESTOR_TYPE_MAP).map(([value, meta]) => (
						<option key={value} value={value}>
							{meta.label}
						</option>
					))}
				</select>
			</div>

			{hasActiveFilters && (
				<button
					type='button'
					onClick={() => onTypeChange(undefined)}
					className='text-xs text-muted hover:text-ink transition-colors cursor-pointer'
				>
					Сбросить фильтры
				</button>
			)}
		</div>
	)
}
