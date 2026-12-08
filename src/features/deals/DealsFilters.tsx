import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'

import { useClients } from '@/entities/client/hooks'
import { DEAL_STATUS_OPTIONS } from '@/entities/deal'
import { useInvestors } from '@/entities/investor/hooks'
import { cn, formatFullName } from '@/shared/utils'

import { ArrowIcon } from '@/shared/icons/ArrowIcon'

import type { DealStatus } from '@/entities/deal/types'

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

	const { data: clientsData } = useClients({ limit: 1000 })
	const { data: investorsData } = useInvestors({ limit: 1000 })

	const clients = clientsData?.data ?? []
	const investors = investorsData?.data ?? []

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
									className,
								)}
							>
								<div className='flex items-center gap-2'>
									<span className='text-sm font-medium text-muted'>
										Статус:
									</span>
									<select
										value={status || ''}
										onChange={(e) =>
											onStatusChange(
												(e.target.value as DealStatus) || undefined,
											)
										}
										className='px-3 py-1.5 text-sm bg-white border border-edge rounded-lg focus:outline-none focus:border-muted/50 transition-all'
									>
										<option value=''>Все</option>
										{DEAL_STATUS_OPTIONS.map(({ label, value }) => (
											<option key={value} value={value}>
												{label}
											</option>
										))}
									</select>
								</div>

								<div className='flex items-center gap-2'>
									<span className='text-sm font-medium text-muted'>
										Клиент:
									</span>
									<select
										value={clientId || ''}
										onChange={(e) =>
											onClientChange(e.target.value || undefined)
										}
										className='px-3 py-1.5 text-sm bg-white border border-edge rounded-lg focus:outline-none focus:border-muted/50 transition-all'
									>
										<option value=''>Все</option>
										{clients.map((client) => (
											<option key={client.id} value={client.id}>
												{formatFullName(
													client.lastName,
													client.firstName,
													client.middleName,
												)}
											</option>
										))}
									</select>
								</div>

								<div className='flex items-center gap-2'>
									<span className='text-sm font-medium text-muted'>
										Инвестор:
									</span>
									<select
										value={investorId || ''}
										onChange={(e) =>
											onInvestorChange(e.target.value || undefined)
										}
										className='px-3 py-1.5 text-sm bg-white border border-edge rounded-lg focus:outline-none focus:border-muted/50 transition-all min-w-[200px]'
									>
										<option value=''>Все</option>
										{investors.map((investor) => (
											<option key={investor.id} value={investor.id}>
												{investor.name}
											</option>
										))}
									</select>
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
