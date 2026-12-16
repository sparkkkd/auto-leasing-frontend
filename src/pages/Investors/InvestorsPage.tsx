import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { Badge, Button, Card, Pagination, SearchInput } from '@/components/ui'
import { useInvestors } from '@/entities/investor/hooks'

import { useDebounce, useMediaQuery } from '@/shared/hooks'
import { useCan } from '@/shared/hooks/useCan'
import { cn } from '@/shared/utils'

import { InvestorsCards } from '@/features/investors/InvestorsCards'
import { InvestorsFilters } from '@/features/investors/InvestorsFilters'
import { InvestorsTable } from '@/features/investors/InvestorsTable'
import { InvestorFormModal } from '@/features/investors/modal/InvestorFormModal'

import { RefreshButton } from '@/components/ui/RefreshButton'
import type { InvestorType } from '@/entities/investor'

const LIMIT = 15

export const InvestorsPage = () => {
	const navigate = useNavigate()

	const isMobile = useMediaQuery('(max-width: 768px)')

	const [isFormOpen, setIsFormOpen] = useState(false)

	const [selectedType, setSelectedType] = useState<InvestorType | undefined>()
	const [currentPage, setCurrentPage] = useState(1)
	const [searchInput, setSearchInput] = useState('')
	const debouncedSearch = useDebounce(searchInput, 400)

	const { can } = useCan()
	const isEmployee = can(['MANAGER', 'ADMIN'])

	const { data, isLoading, isFetching, refetch } = useInvestors({
		page: currentPage,
		limit: LIMIT,
		search: debouncedSearch || undefined,
		type: selectedType,
	})

	const investors = data?.data ?? []
	const totalItems = data?.total ?? 0
	const totalPages = data?.totalPages ?? 1

	const handleTypeChange = (type: InvestorType | undefined) => {
		setSelectedType(type)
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
				<h1 className='ml-1 text-2xl font-semibold'>Инвесторы</h1>
				<Badge
					variant='default'
					className={cn(
						'px-2 py-0.5 flex items-center justify-center border border-edge translate-y-[3px]',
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
				placeholder='Поиск по имени, контактному лицу, номеру телефона, email'
			/>

			<InvestorsFilters
				className='mt-3'
				type={selectedType}
				onTypeChange={handleTypeChange}
			/>

			<div className='mt-4 flex items-end justify-between'>
				{isEmployee && (
					<Button
						className='text-white text-sm'
						onClick={() => setIsFormOpen(true)}
					>
						Новый инвестор
					</Button>
				)}

				<RefreshButton
					className='ml-auto'
					onClick={() => refetch()}
					isLoading={isLoading}
				/>
			</div>

			<Card padding='none' className='mt-2' isClean={isMobile}>
				<InvestorsTable
					className='hidden md:table'
					investors={investors}
					isLoading={isLoading}
					isFetching={isFetching}
					onClick={navigate}
				/>

				<InvestorsCards
					className='md:hidden'
					investors={investors}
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
				<InvestorFormModal
					isOpen={isFormOpen}
					onClose={() => setIsFormOpen(false)}
				/>
			)}
		</div>
	)
}
