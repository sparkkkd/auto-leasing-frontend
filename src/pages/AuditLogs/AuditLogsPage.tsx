import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { Badge, Card, Pagination, Spinner } from '@/components/ui'
import type { AuditLogFilterState } from '@/entities/audit-log'
import { useAuditLogs } from '@/entities/audit-log/hooks'
import { AuditLogFilters } from '@/features/audit-log/AuditLogFilters'
import { AuditLogsCards } from '@/features/audit-log/AuditLogsCards'
import { AuditLogsTable } from '@/features/audit-log/AuditLogsTable'
import { useMediaQuery } from '@/shared/hooks/useMediaQuery'
import { cn } from '@/shared/utils'

const LIMIT = 15

export const AuditLogsPage = () => {
	const navigate = useNavigate()
	const [currentPage, setCurrentPage] = useState(1)
	const [filters, setFilters] = useState<AuditLogFilterState>({})
	const isMobile = useMediaQuery('(max-width: 768px)')

	const { data, isLoading } = useAuditLogs({
		page: currentPage,
		limit: LIMIT,
		...filters,
	})

	const logs = data?.data ?? []
	const totalItems = data?.total ?? 0
	const totalPages = data?.totalPages ?? 1

	const handlePageChange = (page: number) => {
		setCurrentPage(page)
		window.scrollTo({ top: 0, behavior: 'smooth' })
	}

	const handleApplyFilters = (newFilters: AuditLogFilterState) => {
		setFilters(newFilters)
		setCurrentPage(1)
	}

	const handleResetFilters = () => {
		setFilters({})
		setCurrentPage(1)
	}

	return (
		<div>
			<div className={cn('flex items-center gap-x-2', 'lg:justify-between')}>
				<h1 className='ml-1 text-2xl font-semibold'>Журнал аудита</h1>
				<Badge
					variant='default'
					className={cn(
						'px-2 py-0.5 border border-edge translate-y-[3px]',
						'lg:translate-y-[3.4px]',
					)}
				>
					{totalItems}
				</Badge>
			</div>

			{/* Отступ создаётся через mb-4 на кнопке "Фильтры" */}
			<AuditLogFilters
				initialFilters={filters}
				onApply={handleApplyFilters}
				onReset={handleResetFilters}
			/>

			<Card padding='none' isClean={isMobile}>
				<div className='hidden md:block relative'>
					{isLoading && (
						<Spinner className='absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2' />
					)}

					<AuditLogsTable
						logs={logs}
						isLoading={isLoading}
						onClick={navigate}
					/>

					{!isLoading && logs.length === 0 && (
						<div className='p-8 text-center text-muted'>Записи не найдены</div>
					)}
				</div>

				<AuditLogsCards logs={logs} isLoading={isLoading} onClick={navigate} />

				<Pagination
					currentPage={currentPage}
					totalPages={totalPages}
					totalItems={totalItems}
					limit={LIMIT}
					onPageChange={handlePageChange}
				/>
			</Card>
		</div>
	)
}
