import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { useAuditLogs } from '@/entities/audit-log/hooks'
import { useMediaQuery } from '@/shared/hooks/useMediaQuery'
import { cn } from '@/shared/utils'

import { Badge, Card, Pagination } from '@/components/ui'
import { AuditLogFilters } from '@/features/audit-log/AuditLogFilters'
import { AuditLogsCards } from '@/features/audit-log/AuditLogsCards'
import { AuditLogsTable } from '@/features/audit-log/AuditLogsTable'

import { RefreshButton } from '@/components/ui/RefreshButton'
import type { AuditLogFilterState } from '@/entities/audit-log'

const LIMIT = 15

export const AuditLogsPage = () => {
	const navigate = useNavigate()
	const [currentPage, setCurrentPage] = useState(1)
	const [filters, setFilters] = useState<AuditLogFilterState>({})
	const isMobile = useMediaQuery('(max-width: 768px)')

	const { data, isLoading, isFetching, refetch } = useAuditLogs({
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

			<AuditLogFilters
				initialFilters={filters}
				onApply={handleApplyFilters}
				onReset={handleResetFilters}
			/>

			<div className='mb-2 flex'>
				<RefreshButton
					className='ml-auto'
					onClick={() => refetch()}
					isLoading={isLoading}
				/>
			</div>

			<Card padding='none' isClean={isMobile}>
				<AuditLogsTable
					className='hidden md:table'
					logs={logs}
					isLoading={isLoading}
					onClick={navigate}
					isFetching={isFetching}
				/>

				<AuditLogsCards
					className='md:hidden'
					logs={logs}
					isLoading={isLoading}
					onClick={navigate}
					isFetching={isFetching}
				/>
			</Card>

			<Pagination
				currentPage={currentPage}
				totalPages={totalPages}
				totalItems={totalItems}
				limit={LIMIT}
				onPageChange={handlePageChange}
			/>
		</div>
	)
}
