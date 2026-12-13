import { cn, formatCurrency, formatDate } from '@/shared/utils'

import { Card } from '@/components/ui'

import type { CarExpense } from '@/entities/car'
import { routes } from '@/shared/routes'

interface CarExpensesCardsProps {
	className?: string
	expenses: CarExpense[]
	onClick: (id: string) => void
}

export const CarExpensesCards = ({
	className,
	expenses,
	onClick,
}: CarExpensesCardsProps) => {
	return (
		<div className={cn('p-4 pt-0 grid grid-cols-2 gap-4', className)}>
			{expenses.map((expense) => (
				<Card
					key={expense.id}
					className='p-4 last:[&:nth-child(odd)]:col-span-2 border-edge/30 transition-colors duration-200 active:bg-wash'
					onClick={() => onClick(routes.expenses.details(expense.id))}
				>
					<div className='mb-1.5 flex items-start justify-between gap-2'>
						<div className='flex-1 min-w-0'>
							<div className='text-sm font-medium'>
								{formatCurrency(expense.amount)}
							</div>
							<div className='text-xs text-muted mt-0.5'>
								{formatDate(expense.createdAt)}
							</div>
						</div>
					</div>

					{expense.comments && (
						<div className='text-sm text-muted py-1.5 border-t border-edge/50'>
							{expense.comments}
						</div>
					)}

					<div className='text-xs text-muted pt-2 border-t border-edge/50'>
						Автор: {expense.author ? expense.author.name : 'Не указан'}
					</div>
				</Card>
			))}
		</div>
	)
}
