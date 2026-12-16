import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { useExpenses } from '@/entities/expense/hooks'
import { useMediaQuery } from '@/shared/hooks'
import { useCan } from '@/shared/hooks/useCan'
import { cn } from '@/shared/utils'

import { Badge, Button, Card, Pagination } from '@/components/ui'
import { ExpensesCards } from '@/features/expenses/ExpensesCards'
import { ExpensesFilters } from '@/features/expenses/ExpensesFilters'
import { ExpensesTable } from '@/features/expenses/ExpensesTable'
import { ExpenseFormModal } from '@/features/expenses/modal/ExpenseFormModal'

import { RefreshButton } from '@/components/ui/RefreshButton'
import type { ExpenseType } from '@/entities/expense'

const LIMIT = 15

export const ExpensesPage = () => {
	const { can } = useCan()
	const isEmployee = can(['MANAGER', 'ADMIN'])

	const isMobile = useMediaQuery('(max-width: 768px)')

	const navigate = useNavigate()

	const [isFormOpen, setIsFormOpen] = useState(false)

	const [currentPage, setCurrentPage] = useState(1)

	const [selectedType, setSelectedType] = useState<ExpenseType | undefined>()
	const [selectedCarId, setSelectedCarId] = useState<string | undefined>()

	const { data, isLoading, isFetching, refetch } = useExpenses({
		page: currentPage,
		limit: LIMIT,
		type: selectedType,
		carId: selectedCarId,
	})

	const expenses = data?.data ?? []
	const totalItems = data?.total ?? 0
	const totalPages = data?.totalPages ?? 1

	const handleTypeChange = (value: ExpenseType | undefined) => {
		setSelectedType(value)
		setCurrentPage(1)
	}

	const handleCarChange = (value: string | undefined) => {
		setSelectedCarId(value)
		setCurrentPage(1)
	}

	const handleReset = () => {
		setSelectedType(undefined)
		setSelectedCarId(undefined)
		setCurrentPage(1)
	}

	const handlePageChange = (page: number) => {
		setCurrentPage(page)
		window.scrollTo({ top: 0, behavior: 'smooth' })
	}

	return (
		<div>
			<div className={cn('flex items-center gap-x-2', 'lg:justify-between')}>
				<h1 className='ml-1 text-2xl font-semibold'>Расходы</h1>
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

			<ExpensesFilters
				className='mt-4'
				type={selectedType}
				carId={selectedCarId}
				onTypeChange={handleTypeChange}
				onCarChange={handleCarChange}
				onReset={handleReset}
			/>

			<div className='mt-4 flex items-end justify-between'>
				{isEmployee && (
					<Button
						className='mt-4 text-white text-sm'
						onClick={() => setIsFormOpen(true)}
					>
						Новый расход
					</Button>
				)}

				<RefreshButton
					className='ml-auto'
					onClick={() => refetch()}
					isLoading={isLoading}
				/>
			</div>

			<Card padding='none' className='mt-2' isClean={isMobile}>
				<ExpensesTable
					className='hidden md:table'
					expenses={expenses}
					isLoading={isLoading}
					isFetching={isFetching}
					onClick={navigate}
				/>

				<ExpensesCards
					className='md:hidden'
					expenses={expenses}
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
				<ExpenseFormModal
					isOpen={isFormOpen}
					onClose={() => setIsFormOpen(false)}
				/>
			)}
		</div>
	)
}
