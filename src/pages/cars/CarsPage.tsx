import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { useDebounce, useMediaQuery } from '@/shared/hooks'
import { useCan } from '@/shared/hooks/useCan'
import { cn } from '@/shared/utils'

import { Badge, Button, Card, Pagination, SearchInput } from '@/components/ui'
import { useCars } from '@/entities/car/hooks'
import { CarsCards } from '@/features/cars/CarsCards'
import { CarsFilters } from '@/features/cars/CarsFilters'
import { CarsTable } from '@/features/cars/CarsTable'
import { CarFormModal } from '@/features/cars/modal/CarFormModal'

import { RefreshButton } from '@/components/ui/RefreshButton'
import type { CarStatus } from '@/entities/car'

const LIMIT = 15

export const CarsPage = () => {
	const isMobile = useMediaQuery('(max-width: 768px)')

	const navigate = useNavigate()

	const [isFormOpen, setIsFormOpen] = useState(false)

	const { can } = useCan()
	const isEmployee = can(['MANAGER', 'ADMIN'])

	const [selectedStatus, setSelectedStatus] = useState<CarStatus | undefined>()
	const [currentPage, setCurrentPage] = useState(1)
	const [searchInput, setSearchInput] = useState('')

	const debouncedSearch = useDebounce(searchInput, 400)

	const { data, isLoading, isFetching, refetch } = useCars({
		page: currentPage,
		limit: LIMIT,
		search: debouncedSearch || undefined,
		status: selectedStatus,
	})

	const cars = data?.data ?? []
	const totalItems = data?.total ?? 0
	const totalPages = data?.totalPages ?? 1

	const handleStatusChange = (status: CarStatus | undefined) => {
		setSelectedStatus(status)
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
				<h1 className='ml-1 text-2xl font-semibold'>Автомобили</h1>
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
				placeholder='Поиск по марке, модели, VIN или гос. номеру'
			/>

			<CarsFilters
				className='mt-3'
				status={selectedStatus}
				onStatusChange={handleStatusChange}
			/>

			<div className='mt-4 flex items-end justify-between'>
				{isEmployee && (
					<Button
						className='text-white text-sm'
						onClick={() => setIsFormOpen(true)}
					>
						Новая машина
					</Button>
				)}

				<RefreshButton
					className='ml-auto'
					onClick={() => refetch()}
					isLoading={isLoading}
				/>
			</div>

			<Card padding='none' className='mt-4' isClean={isMobile}>
				<CarsTable
					className='hidden md:table'
					cars={cars}
					isLoading={isLoading}
					isFetching={isFetching}
					onClick={navigate}
				/>

				<CarsCards
					className='md:hidden'
					cars={cars}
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
				<CarFormModal
					isOpen={isFormOpen}
					onClose={() => setIsFormOpen(false)}
				/>
			)}
		</div>
	)
}
