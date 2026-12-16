import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'

import { useMediaQuery } from '@/shared/hooks'

import { DateInput, Select } from '@/components/ui'
import { ArrowIcon } from '@/shared/icons/ArrowIcon'
import { cn } from '@/shared/utils'

interface ClientsFiltersProps {
	hasActiveDeal?: string
	dateFrom?: string
	dateTo?: string
	onHasActiveDealChange: (value: string | undefined) => void
	onDateFromChange: (value: string | undefined) => void
	onDateToChange: (value: string | undefined) => void
}

const ACTIVE_DEAL_OPTIONS = [
	{ value: '', label: 'Все клиенты' },
	{ value: 'true', label: 'С активными сделками' },
	{ value: 'false', label: 'Без активных сделок' },
]

export const ClientsFilters = ({
	hasActiveDeal,
	dateFrom,
	dateTo,
	onHasActiveDealChange,
	onDateFromChange,
	onDateToChange,
}: ClientsFiltersProps) => {
	const isMobile = useMediaQuery('(max-width: 768px)')

	const [isFiltersVisible, setIsFiltersVisible] = useState(false)

	const activeDealValue = useMemo(() => {
		return (
			ACTIVE_DEAL_OPTIONS.find((opt) => opt.value === (hasActiveDeal || '')) ||
			ACTIVE_DEAL_OPTIONS[0]
		)
	}, [hasActiveDeal])

	const hasActiveFilters = !!hasActiveDeal || !!dateFrom || !!dateTo

	const handleReset = () => {
		onDateFromChange(undefined)
		onDateToChange(undefined)
		onHasActiveDealChange(undefined)
	}

	return (
		<>
			<button
				className='ml-2 mb-4 mt-2 w-fit flex items-center gap-x-2 cursor-pointer hover:text-accent active:text-accent/70 transition-colors duration-150'
				onClick={() => setIsFiltersVisible((prev) => !prev)}
			>
				<div>Фильтры</div>
				<ArrowIcon
					className={cn(
						'w-4 h-4 rotate-z-90 translate-y-[1px] transition-transform duration-200',
						isFiltersVisible && '-rotate-z-90',
					)}
				/>
			</button>

			<AnimatePresence>
				{isFiltersVisible && (
					<motion.div
						className='overflow-hidden'
						initial={{ height: 0, opacity: 0, scale: 0.85, y: -20 }}
						animate={{ height: 'auto', opacity: 1, scale: 1, y: 0 }}
						exit={{ height: 0, opacity: 0, scale: 0.85, y: -20 }}
						transition={{
							height: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
							opacity: { duration: 0.2 },
						}}
					>
						<div className='p-3 mb-4 w-full flex flex-wrap gap-3 bg-wash/30 rounded-lg border border-edge max-[570px]:flex-col max-[570px]:items-start'>
							<Select
								options={ACTIVE_DEAL_OPTIONS}
								value={activeDealValue.value}
								onChange={(value) => onHasActiveDealChange(value || undefined)}
								isClearable={false}
								isSearchable={false}
								placeholder='Статус сделок'
								className='min-w-[211px] max-[570px]:w-full py-1.5 md:py-0'
								useNative={isMobile}
								usePortal={!isMobile}
							/>

							<div className='flex gap-3 max-[570px]:flex-col max-[570px]:items-start max-[570px]:w-full'>
								<DateInput
									className='min-w-[200px] max-[570px]:w-full'
									wrapperClassName='max-[570px]:flex-col max-[570px]:items-start max-[570px]:w-full'
									label='Дата от'
									value={dateFrom || ''}
									onChange={(e) =>
										onDateFromChange(e.target.value || undefined)
									}
								/>

								<DateInput
									className='min-w-[200px] max-[570px]:w-full'
									wrapperClassName='max-[570px]:flex-col max-[570px]:items-start max-[570px]:w-full'
									label='Дата от'
									value={dateTo || ''}
									onChange={(e) => onDateToChange(e.target.value || undefined)}
								/>
							</div>

							{hasActiveFilters && (
								<button
									type='button'
									onClick={() => handleReset()}
									className='text-xs text-muted hover:text-ink transition-colors cursor-pointer'
								>
									Сбросить фильтры
								</button>
							)}
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</>
	)
}
