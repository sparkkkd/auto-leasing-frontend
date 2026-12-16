import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { useDeals } from '@/entities/deal/hooks'
import { useDebounce, useMediaQuery } from '@/shared/hooks'
import { useCan } from '@/shared/hooks/useCan'
import { cn } from '@/shared/utils'

import { Badge, Button, Card, Pagination, SearchInput } from '@/components/ui'
import { DealsCards } from '@/features/deals/DealsCards'
import { DealsFilters } from '@/features/deals/DealsFilters'
import { DealsTable } from '@/features/deals/DealsTable'
import { DealFormModal } from '@/features/deals/modal/DealFormModal'

import { RefreshButton } from '@/components/ui/RefreshButton'
import type { DealStatus } from '@/entities/deal'

const LIMIT = 15

export const DealsPage = () => {
	const navigate = useNavigate()

	const { can } = useCan()
	const isEmployee = can(['MANAGER', 'ADMIN'])

	const isMobile = useMediaQuery('(max-width: 767px)')

	const [isFormOpen, setIsFormOpen] = useState(false)

	const [selectedStatus, setSelectedStatus] = useState<DealStatus | undefined>()
	const [selectedClientId, setSelectedClientId] = useState<string | undefined>()
	const [selectedInvestorId, setSelectedInvestorId] = useState<
		string | undefined
	>()

	const [currentPage, setCurrentPage] = useState(1)
	const [searchInput, setSearchInput] = useState('')

	const debouncedSearch = useDebounce(searchInput, 400)

	const { data, isLoading, isFetching, refetch } = useDeals({
		page: currentPage,
		limit: LIMIT,
		search: debouncedSearch || undefined,
		status: selectedStatus,
		clientId: selectedClientId,
		investorId: selectedInvestorId,
	})

	const deals = data?.data ?? []
	const totalItems = data?.total ?? 0
	const totalPages = data?.totalPages ?? 1

	const handleStatusChange = (status: DealStatus | undefined) => {
		setSelectedStatus(status)
		setCurrentPage(1)
	}

	const handleClientChange = (clientId: string | undefined) => {
		setSelectedClientId(clientId)
		setCurrentPage(1)
	}

	const handleInvestorChange = (investorId: string | undefined) => {
		setSelectedInvestorId(investorId)
		setCurrentPage(1)
	}

	const handleSearchChange = (value: string) => {
		setSearchInput(value)
		setCurrentPage(1)
	}

	const handleClearSearch = () => {
		setSearchInput('')
		setCurrentPage(1)
	}

	const handlePageChange = (page: number) => {
		setCurrentPage(page)
		window.scrollTo({ top: 0, behavior: 'smooth' })
	}

	return (
		<div>
			<div className={cn('flex items-center gap-x-2', 'lg:justify-between')}>
				<h1 className='ml-1 text-2xl font-semibold'>Сделки</h1>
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

			<SearchInput
				className='mt-4'
				handleClear={handleClearSearch}
				onChange={handleSearchChange}
				value={searchInput}
				placeholder='Поиск по договору, клиенту, авто или инвестору'
			/>

			<DealsFilters
				status={selectedStatus}
				clientId={selectedClientId}
				investorId={selectedInvestorId}
				onStatusChange={handleStatusChange}
				onClientChange={handleClientChange}
				onInvestorChange={handleInvestorChange}
			/>

			<div className='mb-2 flex items-end justify-between'>
				{isEmployee && (
					<Button
						className='text-white text-sm'
						onClick={() => setIsFormOpen(true)}
					>
						Новая сделка
					</Button>
				)}

				<RefreshButton
					className='ml-auto'
					onClick={() => refetch()}
					isLoading={isLoading}
				/>
			</div>

			<Card padding='none' isClean={isMobile}>
				<DealsTable
					className='hidden md:table'
					deals={deals}
					isLoading={isLoading}
					isFetching={isFetching}
					onClick={navigate}
				/>

				<DealsCards
					className='md:hidden'
					deals={deals}
					isLoading={isLoading}
					isFetching={isFetching}
					onClick={navigate}
				/>
			</Card>

			<Pagination
				currentPage={currentPage}
				totalPages={totalPages}
				totalItems={totalItems}
				limit={LIMIT}
				onPageChange={handlePageChange}
			/>

			{isEmployee && (
				<DealFormModal
					isOpen={isFormOpen}
					onClose={() => setIsFormOpen(false)}
				/>
			)}
		</div>
	)
}
