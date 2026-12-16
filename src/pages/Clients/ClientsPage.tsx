import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { useClients } from '@/entities/client/hooks'
import { useDebounce } from '@/shared/hooks'
import { useCan } from '@/shared/hooks/useCan'
import { useMediaQuery } from '@/shared/hooks/useMediaQuery'
import { cn } from '@/shared/utils'

import { Badge, Button, Card, Pagination } from '@/components/ui'
import { RefreshButton } from '@/components/ui/RefreshButton'
import { SearchInput } from '@/components/ui/SearchInput'
import { ClientsCards } from '@/features/clients/ClientsCards'
import { ClientsFilters } from '@/features/clients/ClientsFilters'
import { ClientsTable } from '@/features/clients/ClientsTable'
import { ClientFormModal } from '@/features/clients/modal/ClientFormModal'

const LIMIT = 15

export const ClientsPage = () => {
	const navigate = useNavigate()

	const { can } = useCan()
	const isEmployee = can(['ADMIN', 'MANAGER'])

	const [isFormOpen, setIsFormOpen] = useState(false)

	const [currentPage, setCurrentPage] = useState(1)
	const [searchInput, setSearchInput] = useState('')

	const [hasActiveDeal, setHasActiveDeal] = useState<string | undefined>()
	const [dateFrom, setDateFrom] = useState<string | undefined>()
	const [dateTo, setDateTo] = useState<string | undefined>()

	const isMobile = useMediaQuery('(max-width: 768px)')

	const debouncedSearch = useDebounce(searchInput, 400)

	const { data, isLoading, isFetching, refetch } = useClients({
		page: currentPage,
		limit: LIMIT,
		search: debouncedSearch || undefined,
		dateFrom,
		dateTo,
		hasActiveDeal,
	})

	const clients = data?.data ?? []
	const totalItems = data?.total ?? 0
	const totalPages = data?.totalPages ?? 1

	const handlePageChange = (page: number) => {
		setCurrentPage(page)
		window.scrollTo({ top: 0, behavior: 'smooth' })
	}

	const handleSearchChange = (value: string) => {
		setSearchInput(value)
		setCurrentPage(1)
	}

	const handleClearSearch = () => {
		setSearchInput('')
		setCurrentPage(1)
	}

	const handleHasActiveDealChange = (value: string | undefined) => {
		setHasActiveDeal(value)
		setCurrentPage(1)
	}

	const handleDateFromChange = (value: string | undefined) => {
		setDateFrom(value)
		setCurrentPage(1)
	}

	const handleDateToChange = (value: string | undefined) => {
		setDateTo(value)
		setCurrentPage(1)
	}

	return (
		<div>
			<div className={cn('flex items-center gap-x-2', 'lg:justify-between')}>
				<h1 className='ml-1 text-2xl font-semibold'>Клиенты</h1>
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
				value={searchInput}
				handleClear={handleClearSearch}
				onChange={handleSearchChange}
				placeholder='Поиск по ФИО или телефону'
			/>

			<ClientsFilters
				hasActiveDeal={hasActiveDeal}
				dateFrom={dateFrom}
				dateTo={dateTo}
				onHasActiveDealChange={handleHasActiveDealChange}
				onDateFromChange={handleDateFromChange}
				onDateToChange={handleDateToChange}
			/>

			<div className='mb-2 w-full flex items-end justify-between'>
				{isEmployee && (
					<Button
						className='text-white text-sm'
						onClick={() => setIsFormOpen(true)}
					>
						Новый клиент
					</Button>
				)}

				<RefreshButton
					className='ml-auto'
					onClick={() => refetch()}
					isLoading={isLoading}
				/>
			</div>

			<Card padding='none' isClean={isMobile}>
				<ClientsTable
					className='hidden md:table'
					clients={clients}
					isLoading={isLoading}
					onClick={navigate}
					isFetching={isFetching}
				/>

				<ClientsCards
					className='md:hidden'
					clients={clients}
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

			{isEmployee && (
				<ClientFormModal
					isOpen={isFormOpen}
					onClose={() => setIsFormOpen(false)}
				/>
			)}
		</div>
	)
}
