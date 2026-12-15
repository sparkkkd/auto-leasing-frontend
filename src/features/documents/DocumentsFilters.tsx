import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'

import { useCars } from '@/entities/car/hooks'
import { useDeals } from '@/entities/deal/hooks'
import { DOCUMENT_TYPE_OPTIONS, type DocumentType } from '@/entities/document'
import { useMediaQuery } from '@/shared/hooks'
import { cn, formatCarName } from '@/shared/utils'

import { Select } from '@/components/ui'
import { ArrowIcon } from '@/shared/icons/ArrowIcon'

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
	const isMobile = useMediaQuery('(max-width: 768px)')

	const [isFiltersVisible, setIsFiltersVisible] = useState(false)

	const { data: carsData } = useCars({ limit: 1000 })
	const { data: dealsData } = useDeals({ limit: 1000 })

	const dealsOptions = useMemo(
		() =>
			(dealsData?.data ?? []).map((d) => ({
				value: d.id,
				label: d.contractNumber,
			})),
		[dealsData],
	)

	const carsOptions = useMemo(
		() =>
			(carsData?.data ?? []).map((c) => ({
				value: c.id,
				label: formatCarName(c),
			})),
		[carsData],
	)

	const hasActiveFilters =
		type !== undefined || carId !== undefined || dealId !== undefined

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
						<div
							className={cn(
								'mb-4 flex flex-wrap flex-col items-start gap-3 p-3 bg-wash/30 rounded-lg border border-edge',
								'sm:items-center sm:flex-row',
								className,
							)}
						>
							<div className='flex items-center gap-2 max-[420px]:flex-col max-[420px]:items-start max-[420px]:w-full'>
								<span className='text-sm font-medium text-muted'>Тип:</span>
								<Select
									options={[
										{ value: '', label: 'Все' },
										...DOCUMENT_TYPE_OPTIONS,
									]}
									value={type || ''}
									onChange={(value) =>
										onTypeChange((value as DocumentType) || undefined)
									}
									isClearable={false}
									isSearchable={false}
									usePortal={!isMobile}
									className={cn(
										'py-[6.5px] ml-8 min-w-[302px]',
										'sm:ml-0 md:min-w-[230px] md:py-0',
										'max-[420px]:ml-0 max-[420px]:min-w-0 max-[420px]:w-full',
									)}
									useNative={isMobile}
								/>{' '}
							</div>

							<div className='flex items-center gap-2 max-[420px]:flex-col max-[420px]:items-start max-[420px]:w-full'>
								<span className='text-sm font-medium text-muted'>Машина:</span>
								<Select
									options={carsOptions}
									value={carId || ''}
									onChange={(value) => onCarChange(value || undefined)}
									placeholder='Выберите машину...'
									isClearable={false}
									isSearchable={true}
									className={cn(
										'py-[6.5px] min-w-[302px]',
										'md:min-w-[230px] md:py-0',
										'max-[420px]:min-w-0 max-[420px]:w-full',
									)}
									usePortal={true}
									isMobile={isMobile}
								/>
							</div>

							<div className='flex items-center gap-2 max-[420px]:flex-col max-[420px]:items-start max-[420px]:w-full'>
								<span className='text-sm font-medium text-muted'>Сделка:</span>

								<Select
									options={dealsOptions}
									value={dealId || ''}
									onChange={(value) => onDealChange(value || undefined)}
									isClearable={false}
									isSearchable={true}
									placeholder='Выберите сделку...'
									className={cn(
										'py-[6.5px] ml-2.5 min-w-[302px]',
										'md:ml-0 md:min-w-[230px] md:py-0',
										'max-[420px]:ml-0 max-[420px]:min-w-0 max-[420px]:w-full',
									)}
									isMobile={isMobile}
									usePortal={true}
								/>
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
					</motion.div>
				)}
			</AnimatePresence>
		</>
	)
}
