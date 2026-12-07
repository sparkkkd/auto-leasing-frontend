import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { useDeals } from '@/entities/deal/hooks'
import { useDebounce, useMediaQuery } from '@/shared/hooks'
import { cn } from '@/shared/utils'

import { Badge, Card, Pagination, SearchInput } from '@/components/ui'
import { DealsCards } from '@/features/deals/DealsCards'
import { DealsTable } from '@/features/deals/DealsTable'

const LIMIT = 15

export const DealsPage = () => {
	const navigate = useNavigate()

	const isMobile = useMediaQuery('(max-width: 767px)')

	const [currentPage, setCurrentPage] = useState(1)
	const [searchInput, setSearchInput] = useState('')

	const debouncedSearch = useDebounce(searchInput, 400)

	const { data, isLoading, isFetching } = useDeals({
		page: currentPage,
		limit: LIMIT,
		search: debouncedSearch || undefined,
	})

	const deals = data?.data ?? []
	const totalItems = data?.total ?? 0
	const totalPages = data?.totalPages ?? 1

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

			<Card padding='none' className='mt-4 md:border-none' isClean={isMobile}>
				<DealsTable
					className='hidden md:table'
					deals={deals}
					isLoading={isLoading}
					isFetching={isFetching}
					onClick={navigate}
				/>

				<DealsCards
					deals={deals}
					isLoading={isLoading}
					isFetching={isFetching}
					onClick={navigate}
				/>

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
