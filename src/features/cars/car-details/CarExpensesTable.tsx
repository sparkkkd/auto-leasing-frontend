import { cn, formatCurrency, formatDate } from '@/shared/utils'

import type { CarExpense } from '@/entities/car'
import { routes } from '@/shared/routes'

interface CarExpensesTableProps {
	className?: string
	expenses: CarExpense[]
	onClick: (id: string) => void
}

export const CarExpensesTable = ({
	className,
	expenses,
	onClick,
}: CarExpensesTableProps) => {
	return (
		<table className={cn('w-full overflow-hidden', className)}>
			<thead className='bg-wash'>
				<tr className='text-sm font-medium text-muted'>
					<th className='text-left font-medium px-4 py-2'>Дата</th>
					<th className='text-left font-medium px-4 py-2'>Сумма</th>
					<th className='text-left font-medium px-4 py-2'>Комментарий</th>
					<th className='text-left font-medium px-4 py-2 '>Автор</th>
				</tr>
			</thead>
			<tbody>
				{expenses.map((expense) => (
					<CarExpenseRow key={expense.id} expense={expense} onClick={onClick} />
				))}
			</tbody>
		</table>
	)
}

interface CarExpenseRow {
	expense: CarExpense
	onClick: (id: string) => void
}

const CarExpenseRow = ({ expense, onClick }: CarExpenseRow) => {
	return (
		<tr
			className='text-sm border-b border-edge/50 cursor-pointer last:border-b-0 hover:bg-wash/50'
			onClick={() => onClick(routes.expenses.details(expense.id))}
		>
			<td className='px-4 py-3'>{formatDate(expense.createdAt)}</td>
			<td className='px-4 py-3 font-medium'>
				{formatCurrency(expense.amount)}
			</td>
			<td className='px-4 py-3'>{expense.comments || '—'}</td>
			<td className='px-4 py-3'>
				{expense.author ? (
					<span>{expense.author.name}</span>
				) : (
					<span className=''>Не указан</span>
				)}
			</td>
		</tr>
	)
}
