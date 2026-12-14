import { Select } from '@/components/ui'
import { useDeals } from '@/entities/deal/hooks'
import {
	PAYMENT_DIRECTION_OPTIONS,
	type PaymentDirection,
} from '@/entities/payment'
import { useMediaQuery } from '@/shared/hooks'
import { ArrowIcon } from '@/shared/icons/ArrowIcon'
import { cn } from '@/shared/utils'
import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'

interface PaymentsFiltersProps {
	className?: string
	direction?: PaymentDirection
	dealId?: string
	dateFrom?: string
	dateTo?: string
	onDirectionChange: (value: PaymentDirection | undefined) => void
	onDealChange: (value: string | undefined) => void
	onDateFromChange: (value: string | undefined) => void
	onDateToChange: (value: string | undefined) => void
	onReset: () => void
}

export const PaymentsFilters = ({
	className,
	direction,
	dealId,
	dateFrom,
	dateTo,
	onDirectionChange,
	onDealChange,
	onDateFromChange,
	onDateToChange,
	onReset,
}: PaymentsFiltersProps) => {
	const isMobile = useMediaQuery('(max-width: 768px)')

	const [isFiltersVisible, setIsFiltersVisible] = useState(false)

	const { data: dealsData } = useDeals({ limit: 1000 })

	const dealsOptions = useMemo(
		() =>
			(dealsData?.data ?? []).map((d) => ({
				value: d.id,
				label: d.contractNumber,
			})),
		[dealsData],
	)

	const hasActiveFilters =
		direction !== undefined ||
		dealId !== undefined ||
		dateFrom !== undefined ||
		dateTo !== undefined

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
								'mb-4 flex flex-col flex-wrap items-start gap-y-4 p-3 bg-wash/30 rounded-lg border border-edge',
								'md:flex-row md:items-end md:gap-x-10 md:gap-y-0',
								className,
							)}
						>
							<div
								className={cn(
									'flex flex-col gap-y-2 items-start',
									'max-[420px]:w-full',
								)}
							>
								<div
									className={cn(
										'flex items-center gap-2',
										'max-[420px]:w-full max-[420px]:flex-col max-[420px]:items-start',
									)}
								>
									<span className='text-sm font-medium text-muted'>
										Направление:
									</span>
									<Select
										options={[
											{ value: '', label: 'Все' },
											...PAYMENT_DIRECTION_OPTIONS,
										]}
										value={direction || ''}
										onChange={(value) =>
											onDirectionChange(
												(value as PaymentDirection) || undefined,
											)
										}
										isClearable={false}
										isSearchable={false}
										usePortal={true}
										className={cn(
											'py-[6.5px] min-w-[248px]',
											'md:min-w-[230px] md:py-0',
										)}
										useNative={isMobile}
									/>
								</div>

								<div
									className={cn(
										'w-full flex items-center justify-between gap-2',
										'max-[420px]:w-full max-[420px]:flex-col max-[420px]:items-start',
									)}
								>
									<span className='text-sm font-medium text-muted'>
										Сделка:
									</span>
									<Select
										options={[{ value: '', label: 'Все' }, ...dealsOptions]}
										value={dealId || ''}
										onChange={(value) => onDealChange(value || undefined)}
										placeholder='Выберите сделку...'
										isClearable={false}
										isSearchable={true}
										usePortal={true}
										isMobile={isMobile}
										className={cn(
											'min-w-[248px]',
											'md:min-w-[230px]',
											'max-[420px]:w-full',
										)}
									/>
								</div>
							</div>

							<div className='flex flex-col gap-y-2 items-start max-[420px]:w-full'>
								<div
									className={cn(
										'flex items-center gap-2',
										'max-[420px]:w-full max-[420px]:flex-col max-[420px]:items-start',
									)}
								>
									<span className='text-sm font-medium text-muted'>
										Дата от:
									</span>
									<input
										type='date'
										value={dateFrom || ''}
										onChange={(e) =>
											onDateFromChange(e.target.value || undefined)
										}
										className={cn(
											'px-3 py-2 ml-10 min-w-[248px] md:min-w-[230px] text-base md:text-sm bg-white border border-edge rounded-lg focus:outline-none focus:border-muted/50 transition-all',
											'md:ml-0 max-[420px]:ml-0 max-[420px]:w-full',
										)}
									/>
								</div>

								<div
									className={cn(
										'flex items-center gap-2',
										'max-[420px]:w-full max-[420px]:flex-col max-[420px]:items-start',
									)}
								>
									<span className='text-sm font-medium text-muted'>
										Дата до:
									</span>
									<input
										type='date'
										value={dateTo || ''}
										onChange={(e) =>
											onDateToChange(e.target.value || undefined)
										}
										className={cn(
											'px-3 py-2 ml-[37px] min-w-[248px] md:min-w-[230px] text-base md:text-sm bg-white border border-edge rounded-lg focus:outline-none focus:border-muted/50 transition-all',
											'md:ml-0',
											'max-[420px]:ml-0 max-[420px]:w-full',
										)}
									/>
								</div>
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
