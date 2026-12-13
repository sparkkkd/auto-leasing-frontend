import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'

import { formatCurrency } from '@/shared/utils'

import { Badge, Button, Card } from '@/components/ui'
import { CarExpensesCards } from '@/features/cars/car-details/CarExpensesCards'
import { CarExpensesTable } from '@/features/cars/car-details/CarExpensesTable'

import type { CarExpense } from '@/entities/car'

interface CarDetailsExpensesProps {
	expenses: CarExpense[]
	onAddExpense?: () => void
	canAdd?: boolean
}

export const CarDetailsExpenses = ({
	expenses,
	canAdd,
	onAddExpense,
}: CarDetailsExpensesProps) => {
	const navigate = useNavigate()

	const totalAmount = useMemo(() => {
		return expenses.reduce((sum, expense) => sum + Number(expense.amount), 0)
	}, [expenses])

	if (expenses.length === 0) {
		return (
			<Card padding='none'>
				<div className='px-4 py-3 flex flex-col gap-y-2'>
					<h2 className='text-lg font-semibold'>Расходы</h2>
					<div className='flex flex-col gap-y-2'>
						<div className='text-muted'>У машины еще нет расходов</div>
						{canAdd && onAddExpense && (
							<Button
								className='w-fit'
								variant='outline'
								size='sm'
								onClick={onAddExpense}
							>
								Добавить расход
							</Button>
						)}
					</div>
				</div>
			</Card>
		)
	}

	return (
		<Card padding='none'>
			<div className='px-4 py-3 flex items-center justify-between'>
				<h2 className='text-lg font-semibold'>Расходы</h2>
				<div className='flex items-center gap-x-4'>
					{canAdd && onAddExpense && (
						<Button variant='outline' size='sm' onClick={onAddExpense}>
							+ расход
						</Button>
					)}
					<Badge variant='default' className='p-2.5 py-1.5 relative text-xs'>
						<span className='leading-none'>{expenses.length}</span>
					</Badge>
				</div>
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
