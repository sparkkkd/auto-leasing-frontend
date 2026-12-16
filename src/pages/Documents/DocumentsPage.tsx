import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { useDocuments } from '@/entities/document/hooks'
import { useMediaQuery } from '@/shared/hooks'
import { useCan } from '@/shared/hooks/useCan'
import { cn } from '@/shared/utils'

import { Badge, Button, Card, Pagination } from '@/components/ui'
import { DocumentsCards } from '@/features/documents/DocumentsCards'
import { DocumentsFilters } from '@/features/documents/DocumentsFilters'
import { DocumentsTable } from '@/features/documents/DocumentsTable'
import { DocumentFormModal } from '@/features/documents/modal/DocumentFormModal'

import { RefreshButton } from '@/components/ui/RefreshButton'
import type { DocumentType } from '@/entities/document'

const LIMIT = 15

export const DocumentsPage = () => {
	const { can } = useCan()
	const isEmployee = can(['MANAGER', 'ADMIN'])

	const isMobile = useMediaQuery('(max-width: 768px)')

	const navigate = useNavigate()

	const [currentPage, setCurrentPage] = useState(1)

	const [isFormOpen, setIsFormOpen] = useState(false)

	const [selectedType, setSelectedType] = useState<DocumentType | undefined>()
	const [selectedCarId, setSelectedCarId] = useState<string | undefined>()
	const [selectedDealId, setSelectedDealId] = useState<string | undefined>()

	const { data, isLoading, isFetching, refetch } = useDocuments({
		page: currentPage,
		limit: LIMIT,
		type: selectedType,
		carId: selectedCarId,
		dealId: selectedDealId,
	})

	const documents = data?.data ?? []
	const totalItems = data?.total ?? 0
	const totalPages = data?.totalPages ?? 1

	const handleTypeChange = (value: DocumentType) => {
		setSelectedType(value)
		setCurrentPage(1)
	}

	const handleCarChange = (value: string | undefined) => {
		setSelectedCarId(value)
		setCurrentPage(1)
	}

	const handleDealChange = (value: string | undefined) => {
		setSelectedDealId(value)
		setCurrentPage(1)
	}

	const handleReset = () => {
		setSelectedType(undefined)
		setSelectedCarId(undefined)
		setSelectedDealId(undefined)
		setCurrentPage(1)
	}

	const handlePageChange = (page: number) => {
		setCurrentPage(page)
		window.scrollTo({ top: 0, behavior: 'smooth' })
	}

	return (
		<div>
			<div className={cn('flex items-center gap-x-2', 'lg:justify-between')}>
				<h1 className='ml-1 text-2xl font-semibold'>Документы</h1>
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

			<DocumentsFilters
				type={selectedType}
				carId={selectedCarId}
				dealId={selectedDealId}
				onTypeChange={handleTypeChange}
				onCarChange={handleCarChange}
				onDealChange={handleDealChange}
				onReset={handleReset}
			/>

			<div className='flex items-end justify-between'>
				{isEmployee && (
					<Button
						className='text-white text-sm'
						onClick={() => setIsFormOpen(true)}
					>
						Новый документ
					</Button>
				)}

				<RefreshButton
					className='ml-auto'
					onClick={() => refetch()}
					isLoading={isLoading}
				/>
			</div>

			<Card padding='none' className='mt-4' isClean={isMobile}>
				<DocumentsTable
					className='hidden md:table'
					documents={documents}
					isLoading={isLoading}
					isFetching={isFetching}
					onClick={navigate}
				/>

				<DocumentsCards
					className='md:hidden'
					documents={documents}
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
				<DocumentFormModal
					isOpen={isFormOpen}
					onClose={() => setIsFormOpen(false)}
				/>
			)}
		</div>
	)
}
