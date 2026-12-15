import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'

import { useClients } from '@/entities/client/hooks'
import { DEAL_STATUS_OPTIONS } from '@/entities/deal'
import { useInvestors } from '@/entities/investor/hooks'
import { cn } from '@/shared/utils'

import { ArrowIcon } from '@/shared/icons/ArrowIcon'

import { Select } from '@/components/ui'
import type { DealStatus } from '@/entities/deal/types'
import { useMediaQuery } from '@/shared/hooks'

interface DealsFiltersProps {
	className?: string
	status?: DealStatus
	clientId?: string
	investorId?: string
	onStatusChange: (status: DealStatus | undefined) => void
	onClientChange: (clientId: string | undefined) => void
	onInvestorChange: (investorId: string | undefined) => void
}

export const DealsFilters = ({
	className,
	status,
	clientId,
	investorId,
	onStatusChange,
	onClientChange,
	onInvestorChange,
}: DealsFiltersProps) => {
	const [isFiltersVisible, setIsFiltersVisible] = useState(false)

	const isMobile = useMediaQuery('(max-width: 768px)')

	const { data: clientsData } = useClients({ limit: 1000 })
	const { data: investorsData } = useInvestors({ limit: 1000 })

	const clientOptions = useMemo(
		() =>
			(clientsData?.data ?? []).map((c) => ({
				value: c.id,
				label: `${c.lastName} ${c.firstName} ${c.middleName || ''}`.trim(),
			})),
		[clientsData],
	)

	const investorsOptions = useMemo(
		() =>
			(investorsData?.data ?? []).map((i) => ({
				value: i.id,
				label: i.name,
			})),
		[investorsData],
	)

	const hasActiveFilters =
		status !== undefined || clientId !== undefined || investorId !== undefined

	const handleReset = () => {
		onStatusChange(undefined)
		onClientChange(undefined)
		onInvestorChange(undefined)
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

			<AnimatePresence initial={false}>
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
						<div className='mb-4 p-3 bg-wash/30 rounded-lg border border-edge'>
							<div
								className={cn(
									'flex flex-wrap items-center gap-3 bg-wash/30',
									'max-[620px]:flex-col max-[620px]:w-full',
									className,
								)}
							>
								<div className='flex items-center gap-2 max-[620px]:w-full'>
									<span className='text-sm font-medium text-muted'>
										Статус:
									</span>
									<Select
										options={[
											{ value: '', label: 'Все' },
											...DEAL_STATUS_OPTIONS,
										]}
										value={status || ''}
										onChange={(value) =>
											onStatusChange((value as DealStatus) || undefined)
										}
										isClearable={false}
										isSearchable={false}
										usePortal={true}
										className='min-w-[151px] py-1.5 md:py-0 max-[620px]:w-full max-[620px]:min-w-0'
										useNative={isMobile}
									/>
								</div>

								<div className='flex items-center gap-2 max-[620px]:w-full'>
									<span className='text-sm font-medium text-muted'>
										Клиент:
									</span>

									<Select
										options={[{ value: '', label: 'Все' }, ...clientOptions]}
										value={clientId || ''}
										onChange={(value) => onClientChange(value || undefined)}
										placeholder='Выберите клиента...'
										isClearable={false}
										isSearchable={true}
										className='min-w-[305px] max-[620px]:w-full max-[620px]:min-w-0'
										usePortal={true}
										isMobile={isMobile}
									/>
								</div>

								<div className='flex items-center gap-2 max-[620px]:w-full'>
									<span className='text-sm font-medium text-muted'>
										Инвестор:
									</span>

									<Select
										options={[{ value: '', label: 'Все' }, ...investorsOptions]}
										value={investorId || ''}
										onChange={(value) => onInvestorChange(value || undefined)}
										placeholder='Выберите инвестора...'
										isClearable={false}
										isSearchable={true}
										// max-[430px]:min-w-[200px]
										className='min-w-[305px] max-[620px]:w-full max-[620px]:min-w-0'
										usePortal={true}
										isMobile={isMobile}
									/>
								</div>

								{hasActiveFilters && (
									<button
										type='button'
										onClick={handleReset}
										className='text-xs text-muted hover:text-ink transition-colors cursor-pointer ml-auto'
									>
										Сбросить фильтры
									</button>
								)}
							</div>
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</>
	)
}
