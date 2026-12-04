import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'

import {
	AUDIT_ACTION_OPTIONS,
	ENTITY_TYPE_OPTIONS,
	type AuditLogFilterState,
} from '@/entities/audit-log'
import { useUsers } from '@/entities/user/hooks'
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
	const [filters, setFilters] = useState<AuditLogFilterState>(initialFilters)
	const [isFiltersVisible, setIsFiltersVisible] = useState(false)

	const { data: usersData } = useUsers({ limit: 100 })
	const users = usersData?.data || []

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
						initial={{ height: 0, opacity: 0 }}
						animate={{ height: 'auto', opacity: 1 }}
						exit={{ height: 0, opacity: 0 }}
						transition={{
							height: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
							opacity: { duration: 0.2 },
						}}
					>
						<div
							className={cn(
								'mb-4 space-y-4 p-4 bg-wash/30 rounded-xl border border-edge',
								className,
							)}
						>
							{/* Сетка фильтров */}
							<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4'>
								<div className='space-y-1.5'>
									<label className='text-xs font-medium text-muted'>
										Пользователь
									</label>
									<select
										value={filters.userId || ''}
										onChange={(e) => handleChange('userId', e.target.value)}
										className='w-full px-3 py-2 text-sm bg-white border border-edge rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all'
									>
										<option value=''>Все</option>
										{users.map((user) => (
											<option key={user.id} value={user.id}>
												{user.name}
											</option>
										))}
									</select>
								</div>

								<div className='space-y-1.5'>
									<label className='text-xs font-medium text-muted'>
										Сущность
									</label>
									<select
										value={filters.entityType || ''}
										onChange={(e) => handleChange('entityType', e.target.value)}
										className='w-full px-3 py-2 text-sm bg-white border border-edge rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all'
									>
										<option value=''>Все</option>
										{ENTITY_TYPE_OPTIONS.map((option) => (
											<option key={option.value} value={option.value}>
												{option.label}
											</option>
										))}
									</select>
								</div>

								<div className='space-y-1.5'>
									<label className='text-xs font-medium text-muted'>
										Действие
									</label>
									<select
										value={filters.action || ''}
										onChange={(e) => handleChange('action', e.target.value)}
										className='w-full px-3 py-2 text-sm bg-white border border-edge rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all'
									>
										<option value=''>Все</option>
										{AUDIT_ACTION_OPTIONS.map((option) => (
											<option key={option.value} value={option.value}>
												{option.label}
											</option>
										))}
									</select>
								</div>

								<div className='space-y-1.5'>
									<label className='text-xs font-medium text-muted'>
										Дата от
									</label>
									<input
										type='date'
										value={filters.dateFrom || ''}
										onChange={(e) => handleChange('dateFrom', e.target.value)}
										className='w-full px-3 py-2 text-sm bg-white border border-edge rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all'
									/>
								</div>

								<div className='space-y-1.5'>
									<label className='text-xs font-medium text-muted'>
										Дата до
									</label>
									<input
										type='date'
										value={filters.dateTo || ''}
										onChange={(e) => handleChange('dateTo', e.target.value)}
										className='w-full px-3 py-2 text-sm bg-white border border-edge rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all'
									/>
								</div>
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
									className='px-4 py-2 text-sm font-semibold text-white bg-accent rounded-lg hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer'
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
