import { EXPENSE_TYPE_MAP } from '@/entities/expense'
import { routes } from '@/shared/routes'
import { cn, formatCurrency, formatDate } from '@/shared/utils'

import { Badge, Card } from '@/components/ui'
import { ExpenseCardSkeleton } from './ExpenseCardSkeleton'

import type { ExpenseListItem } from '@/entities/expense/types'

interface ExpensesCardsProps {
	className?: string
	expenses: ExpenseListItem[]
	isLoading: boolean
	isFetching: boolean
	onClick: (id: string) => void
}

export const ExpensesCards = ({
	className,
	expenses,
	isLoading,
	isFetching,
	onClick,
}: ExpensesCardsProps) => {
	if (!isLoading && expenses.length === 0) {
		return (
			<div className='p-8 text-center text-muted md:hidden'>
				Расходы не найдены
			</div>
		)
	}

	return (
		<div className={cn('flex flex-col gap-y-4', className)}>
			{isLoading
				? Array.from({ length: 4 }).map((_, i) => (
						<ExpenseCardSkeleton key={i} />
					))
				: expenses.map((expense) => (
						<ExpenseCard
							key={expense.id}
							expense={expense}
							onClick={onClick}
							isFetching={isFetching}
						/>
					))}
		</div>
	)
}

interface ExpenseCardProps {
	expense: ExpenseListItem
	onClick: (id: string) => void
	isFetching: boolean
}

const ExpenseCard = ({ expense, isFetching, onClick }: ExpenseCardProps) => {
	const typeConfig = EXPENSE_TYPE_MAP[expense.type]
	return (
		<Card
			key={expense.id}
			className={cn(
				'p-4 hover:bg-wash/50 active:bg-wash transition-colors cursor-pointer',
				isFetching && 'opacity-50 pointer-events-none',
			)}
			onClick={() => onClick(routes.expenses.details(expense.id))}
		>
			<div className='flex items-start justify-between gap-x-3 mb-3'>
				<div className='min-w-0 flex-1'>
					<div className='flex items-center gap-2 flex-wrap'>
						<Badge variant={typeConfig.variant}>{typeConfig.label}</Badge>
						<span className='text-xs text-muted'>
							{formatDate(expense.createdAt)}
						</span>
					</div>
					{expense.car && (
						<div className='flex flex-col text-sm mt-1 truncate'>
							{expense.car.make} {expense.car.model} {expense.car.year}
							<span>{expense.car.licensePlate || 'Без номера'}</span>
							<span>{expense.car.vin || 'Без VIN'}</span>
						</div>
					)}

					<div className='mt-2 text-sm text-muted'>
						Создал: {expense.author?.name || '-'}
					</div>
				</div>
				<div className='text-base font-semibold shrink-0'>
					{formatCurrency(expense.amount)}
				</div>
			</div>

			{expense.comments && (
				<div className='text-sm text-muted truncate mt-2 pt-2 border-t border-edge'>
					{expense.comments}
				</div>
			)}
		</Card>
	)
}
