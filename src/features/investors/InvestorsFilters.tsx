import { INVESTOR_TYPE_OPTIONS } from '@/entities/investor'
import { useMediaQuery } from '@/shared/hooks'
import { cn } from '@/shared/utils'

import { Select } from '@/components/ui/'

import type { InvestorType } from '@/entities/investor/types'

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

	const isMobile = useMediaQuery('(max-width: 768px)')

	return (
		<div className={cn('flex flex-wrap items-center gap-3', className)}>
			<div className='flex items-center gap-2'>
				<span className='text-sm font-medium text-muted'>Тип:</span>
				{!isMobile ? (
					<Select
						options={[{ value: '', label: 'Все' }, ...INVESTOR_TYPE_OPTIONS]}
						value={type || ''}
						onChange={(value) =>
							onTypeChange((value as InvestorType) || undefined)
						}
						placeholder='Выберите тип...'
						isClearable={false}
						isSearchable={false}
						className='min-w-[146px]'
					/>
				) : (
					<select
						value={type || ''}
						onChange={(e) =>
							onTypeChange((e.target.value as InvestorType) || undefined)
						}
						className='px-3 py-1.5 text-sm bg-white border border-edge rounded-lg focus:outline-none focus:ring-transparent focus:border-muted/50 transition-all'
					>
						<option value=''>Все</option>
						{INVESTOR_TYPE_OPTIONS.map(({ label, value }) => (
							<option key={value} value={value}>
								{label}
							</option>
						))}
					</select>
				)}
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
