import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'

import { formatCurrency } from '@/shared/utils'

import { Badge, Card } from '@/components/ui'
import { CarExpensesCards } from '@/features/cars/car-details/CarExpensesCards'
import { CarExpensesTable } from '@/features/cars/car-details/CarExpensesTable'

import type { CarExpense } from '@/entities/car'

interface CarDetailsExpensesProps {
	expenses: CarExpense[]
}

export const CarDetailsExpenses = ({ expenses }: CarDetailsExpensesProps) => {
	const navigate = useNavigate()

	const totalAmount = useMemo(() => {
		return expenses.reduce((sum, expense) => sum + Number(expense.amount), 0)
	}, [expenses])

	if (expenses.length === 0) {
		return null
	}

	return (
		<Card padding='none'>
			<div className='px-4 py-3 flex items-center justify-between'>
				<h2 className='text-lg font-semibold'>Расходы</h2>
				<Badge variant='default' className='px-2 text-xs'>
					{expenses.length}
				</Badge>
			</div>

			<CarExpensesCards
				className='md:hidden'
				expenses={expenses}
				onClick={navigate}
			/>
			<CarExpensesTable
				className='hidden md:table'
				expenses={expenses}
				onClick={navigate}
			/>

			<div className='px-4 py-3 flex gap-x-2 items-baseline border-t border-edge/50'>
				<span className='text-sm font-medium text-muted'>Итого:</span>
				<span className='text-md font-bold'>{formatCurrency(totalAmount)}</span>
			</div>
		</Card>
	)
}
