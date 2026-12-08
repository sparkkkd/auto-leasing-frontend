import { useDeals } from '@/entities/deal/hooks'
import {
	PAYMENT_DIRECTION_OPTIONS,
	type PaymentDirection,
} from '@/entities/payment'
import { ArrowIcon } from '@/shared/icons/ArrowIcon'
import { cn } from '@/shared/utils'
import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'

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
	const [isFiltersVisible, setIsFiltersVisible] = useState(false)

	const { data: dealsData } = useDeals({ limit: 1000 })
	const deals = dealsData?.data ?? []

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
								'mb-4 flex flex-wrap items-center gap-3 p-3 bg-wash/30 rounded-lg border border-edge',
								className,
							)}
						>
							<div className='flex items-center gap-2'>
								<span className='text-sm font-medium text-muted'>
									Направление:
								</span>
								<select
									value={direction || ''}
									onChange={(e) =>
										onDirectionChange(
											(e.target.value as PaymentDirection) || undefined,
										)
									}
									className='px-3 py-1.5 text-sm bg-white border border-edge rounded-lg focus:outline-none focus:border-muted/50 transition-all'
								>
									<option value=''>Все</option>
									{PAYMENT_DIRECTION_OPTIONS.map((opt) => (
										<option key={opt.value} value={opt.value}>
											{opt.label}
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

							<div className='flex items-center gap-2'>
								<span className='text-sm font-medium text-muted'>Дата от:</span>
								<input
									type='date'
									value={dateFrom || ''}
									onChange={(e) =>
										onDateFromChange(e.target.value || undefined)
									}
									className='px-3 py-1.5 text-sm bg-white border border-edge rounded-lg focus:outline-none focus:border-muted/50 transition-all'
								/>
							</div>

							<div className='flex items-center gap-2'>
								<span className='text-sm font-medium text-muted'>Дата до:</span>
								<input
									type='date'
									value={dateTo || ''}
									onChange={(e) => onDateToChange(e.target.value || undefined)}
									className='px-3 py-1.5 text-sm bg-white border border-edge rounded-lg focus:outline-none focus:border-muted/50 transition-all'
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
