import { Badge, BaseSkeleton } from '@/components/ui'
import { EXPENSE_TYPE_MAP } from '@/entities/expense'
import type { ExpenseListItem } from '@/entities/expense/types'
import { routes } from '@/shared/routes'
import { cn, formatCurrency, formatDate } from '@/shared/utils'

interface ExpensesTableProps {
	className?: string
	expenses: ExpenseListItem[]
	isLoading: boolean
	isFetching: boolean
	isPlaceholderData?: boolean
	onClick: (id: string) => void
}

export const ExpensesTable = ({
	className,
	expenses,
	isLoading,
	isFetching,
	onClick,
}: ExpensesTableProps) => {
	if (!isLoading && expenses.length === 0) {
		return (
			<div className='p-8 text-center text-muted hidden md:block'>
				Расходы не найдены
			</div>
		)
	}

	return (
		<table className={cn('w-full rounded-xl overflow-hidden', className)}>
			<thead>
				<tr className='bg-wash'>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/6'>
						Дата
					</th>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/6'>
						Тип
					</th>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/4'>
						Машина
					</th>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/5'>
						Комментарий
					</th>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/6'>
						Автор
					</th>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/6'>
						Сумма
					</th>
				</tr>
			</thead>
			<tbody>
				{isLoading
					? Array.from({ length: 5 }).map((_, i) => (
							<tr key={i} className='border-b border-edge'>
								<td className='py-3 px-4'>
									<BaseSkeleton className='w-24 h-4' />
								</td>
								<td className='py-3 px-4'>
									<BaseSkeleton className='w-20 h-4' />
								</td>
								<td className='py-3 px-4'>
									<BaseSkeleton className='w-28 h-4' />
								</td>
								<td className='py-3 px-4'>
									<BaseSkeleton className='w-32 h-4' />
								</td>
								<td className='py-3 px-4'>
									<BaseSkeleton className='w-20 h-4' />
								</td>
								<td className='py-3 px-4'>
									<BaseSkeleton className='w-24 h-4' />
								</td>
							</tr>
						))
					: expenses.map((expense) => (
							<ExpenseRow
								key={expense.id}
								expense={expense}
								isFetching={isFetching}
								onClick={onClick}
							/>
						))}
			</tbody>
		</table>
	)
}

interface ExpenseRowProps {
	expense: ExpenseListItem
	onClick: (id: string) => void
	isFetching: boolean
}

const ExpenseRow = ({ expense, isFetching, onClick }: ExpenseRowProps) => {
	const typeConfig = EXPENSE_TYPE_MAP[expense.type]
	return (
		<tr
			key={expense.id}
			className={cn(
				'border-b border-edge last:border-b-0 hover:bg-wash/50 transition-colors cursor-pointer',
				isFetching && 'opacity-50 pointer-events-none',
			)}
			onClick={() => onClick(routes.expenses.details(expense.id))}
		>
			<td className='py-3 px-4 text-sm text-muted'>
				{formatDate(expense.createdAt)}
			</td>
			<td className='py-3 px-4'>
				<Badge variant={typeConfig.variant}>{typeConfig.label}</Badge>
			</td>
			<td className='py-3 px-4 text-sm'>
				{expense.car ? (
					<div>
						<div>
							{expense.car.make} {expense.car.model}
						</div>
						<div className='text-xs text-muted font-mono'>
							{expense.car.licensePlate || 'Без номера'}
						</div>
						<div className='text-xs text-muted font-mono'>
							{expense.car.vin || 'Без VIN'}
						</div>
					</div>
				) : (
					<span className='text-muted'>—</span>
				)}
			</td>
			<td className='py-3 px-4 text-sm truncate max-w-[200px]'>
				{expense.comments || '—'}
			</td>
			<td className='py-3 px-4 text-sm'>{expense.author?.name || '-'}</td>
			<td className='py-3 px-4 text-sm font-medium'>
				{formatCurrency(expense.amount)}
			</td>
		</tr>
	)
}
