import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'

import { DateInput, Select } from '@/components/ui'
import {
	AUDIT_ACTION_OPTIONS,
	ENTITY_TYPE_OPTIONS,
	type AuditLogFilterState,
} from '@/entities/audit-log'
import { useUsers } from '@/entities/user/hooks'
import { useMediaQuery } from '@/shared/hooks'
import { ArrowIcon } from '@/shared/icons/ArrowIcon'
import { cn } from '@/shared/utils'

interface AuditLogFiltersProps {
	className?: string
	initialFilters?: AuditLogFilterState
	onApply: (filters: AuditLogFilterState) => void
	onReset: () => void
}

export const AuditLogFilters = ({
	className,
	initialFilters = {},
	onApply,
	onReset,
}: AuditLogFiltersProps) => {
	const isMobile = useMediaQuery('(max-width: 768px)')

	const [filters, setFilters] = useState<AuditLogFilterState>(initialFilters)
	const [isFiltersVisible, setIsFiltersVisible] = useState(false)

	const { data: usersData } = useUsers({ limit: 100 })

	const usersOptions = useMemo(
		() =>
			(usersData?.data ?? []).map((u) => ({
				value: u.id,
				label: u.name,
			})),
		[usersData],
	)

	const handleChange = (key: keyof AuditLogFilterState, value: string) => {
		setFilters((prev) => ({ ...prev, [key]: value || undefined }))
	}

	const handleApply = () => onApply(filters)

	const handleReset = () => {
		setFilters({})
		onReset()
	}

	const hasActiveFilters = Object.values(filters).some((v) => v !== undefined)

	return (
		<div>
			<button
				className='ml-2 mb-4 mt-2 w-fit flex items-center gap-x-2 cursor-pointer hover:text-accent '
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
						<div
							className={cn(
								'mb-4 space-y-4 p-4 rounded-xl border border-edge',
								className,
							)}
						>
							<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4'>
								<div className='flex flex-col gap-2 justify-center'>
									<label className='text-sm font-medium text-muted'>
										Пользователь
									</label>
									<Select
										options={[{ value: '', label: 'Все' }, ...usersOptions]}
										value={filters.userId || ''}
										onChange={(value) => handleChange('userId', value)}
										isClearable={false}
										isSearchable={true}
										usePortal={true}
										className={cn('py-[6.5px]', 'md:max-w-full md:py-0')}
										isMobile={isMobile}
									/>
								</div>

								<div className='flex flex-col gap-2 justify-center'>
									<label className='text-sm font-medium text-muted'>
										Сущность
									</label>
									<Select
										options={[
											{ value: '', label: 'Все' },
											...ENTITY_TYPE_OPTIONS,
										]}
										value={filters.entityType || ''}
										onChange={(value) => handleChange('entityType', value)}
										isClearable={false}
										isSearchable={false}
										usePortal={true}
										className={cn('py-[6.5px]', 'md:max-w-full md:py-0')}
										useNative={isMobile}
									/>
								</div>

								<div className='flex flex-col gap-2 justify-center'>
									<label className='text-sm font-medium text-muted'>
										Действие
									</label>
									<Select
										options={[
											{ value: '', label: 'Все' },
											...AUDIT_ACTION_OPTIONS,
										]}
										value={filters.action || ''}
										onChange={(value) => handleChange('action', value)}
										isClearable={false}
										isSearchable={false}
										usePortal={true}
										className={cn('py-[6.5px]', 'md:max-w-full md:py-0')}
										useNative={isMobile}
									/>
								</div>

								<DateInput
									wrapperClassName='flex-col items-start justify-center'
									className='w-full py-2'
									label='Дата от'
									onChange={(e) => handleChange('dateFrom', e.target.value)}
									value={filters.dateFrom || ''}
								/>

								<DateInput
									wrapperClassName='flex-col items-start justify-center'
									className='w-full py-2'
									label='Дата до'
									onChange={(e) => handleChange('dateTo', e.target.value)}
									value={filters.dateTo || ''}
								/>
							</div>

							<div className='flex items-center justify-end gap-x-3 pt-3 border-t border-edge'>
								<button
									type='button'
									onClick={handleReset}
									disabled={!hasActiveFilters}
									className='px-4 py-2 text-sm font-medium text-muted hover:text-ink disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer'
								>
									Сбросить
								</button>
								<button
									type='button'
									onClick={handleApply}
									className='px-4 py-2 text-sm font-semibold text-white dark:text-[#fff] bg-accent rounded-lg hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer'
								>
									Применить фильтры
								</button>
							</div>
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	)
}
