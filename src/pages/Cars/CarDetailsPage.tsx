import { useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

import { useCarById } from '@/entities/car/hooks'
import { useBreadcrumbs } from '@/shared/hooks'
import { useCan } from '@/shared/hooks/useCan'
import { queryKeys } from '@/shared/lib/queryKeys'
import { routes } from '@/shared/routes'

import { Spinner } from '@/components/ui'
import { BackButton } from '@/components/ui/BackButton'
import { CarDetailsClient } from '@/features/cars/car-details/CarDetailsClient'
import { CarDetailsDeals } from '@/features/cars/car-details/CarDetailsDeals'
import { CarDetailsExpenses } from '@/features/cars/car-details/CarDetailsExpenses'
import { CarDetailsHeader } from '@/features/cars/car-details/CarDetailsHeader'
import { CarDetailsInfo } from '@/features/cars/car-details/CarDetailsInfo'
import { DocumentsSection } from '@/features/documents/DocumentsSection'
import { DocumentFormModal } from '@/features/documents/modal/DocumentFormModal'
import { ExpenseFormModal } from '@/features/expenses/modal/ExpenseFormModal'

export const CarDetailsPage = () => {
	const navigate = useNavigate()

	const queryClient = useQueryClient()

	const { can } = useCan()
	const isEmployee = can(['MANAGER', 'ADMIN'])

	const [isDocModalOpen, setIsDocModalOpen] = useState(false)
	const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false)

	const { id } = useParams<{ id: string }>()
	const { data: car, isLoading } = useCarById(id || '')

	useBreadcrumbs([
		'Рабочее пространство',
		'Автомобили',
		car ? `${car.make} ${car.model} ${car.year}` : '',
	])

	const handleDocumentSuccess = () => {
		if (car?.id) {
			queryClient.invalidateQueries({ queryKey: queryKeys.cars.detail(car.id) })
			queryClient.invalidateQueries({ queryKey: queryKeys.documents.lists() })
		}
	}

	const handleExpenseSuccess = () => {
		if (car?.id) {
			queryClient.invalidateQueries({ queryKey: queryKeys.cars.detail(car.id) })
			queryClient.invalidateQueries({ queryKey: queryKeys.expenses.lists() })
		}
	}

	if (isLoading || !car) {
		return (
			<div className='flex items-center justify-center min-h-[400px]'>
				<Spinner />
			</div>
		)
	}

	const carDisplayName = `${car.make} ${car.model} ${car.year} ${car.licensePlate ? `(${car.licensePlate})` : ''}`

	return (
		<div className='space-y-6'>
			<BackButton onClick={() => navigate(routes.cars.list)} />

			<CarDetailsHeader car={car} navigate={() => navigate(routes.cars.list)} />
			<CarDetailsInfo car={car} />

			{car.documents && (
				<DocumentsSection
					documents={car.documents}
					title='Документы автомобиля'
					showExpiryStatus={true}
					canAdd={isEmployee}
					onAddDocument={() => setIsDocModalOpen(true)}
				/>
			)}

			{car.clientId && car.client && <CarDetailsClient client={car.client} />}

			{car.deals.length > 0 && <CarDetailsDeals deals={car.deals} />}

			<CarDetailsExpenses
				expenses={car.expenses}
				canAdd={isEmployee}
				onAddExpense={() => setIsExpenseModalOpen(true)}
			/>

			{isEmployee && (
				<DocumentFormModal
					isOpen={isDocModalOpen}
					onClose={() => setIsDocModalOpen(false)}
					preselectedEntity={{
						type: 'car',
						id: car.id,
						displayName: carDisplayName,
					}}
					onSuccess={handleDocumentSuccess}
				/>
			)}

			{isEmployee && (
				<ExpenseFormModal
					isOpen={isExpenseModalOpen}
					onClose={() => setIsExpenseModalOpen(false)}
					preselectedCarValues={{
						id: car.id,
						carName: carDisplayName,
					}}
					onSuccess={handleExpenseSuccess}
				/>
			)}
		</div>
	)
}
