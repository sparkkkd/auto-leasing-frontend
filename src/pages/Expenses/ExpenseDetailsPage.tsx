import { useState } from 'react'
import toast from 'react-hot-toast'
import { useNavigate, useParams } from 'react-router-dom'

import { EXPENSE_TYPE_MAP } from '@/entities/expense'
import { useDeleteExpense, useExpenseById } from '@/entities/expense/hooks'
import { routes } from '@/shared/routes'
import { formatCurrency, formatDate } from '@/shared/utils'

import { getApiErrorMessage } from '@/shared/api/api-error'
import { useBreadcrumbs, useConfirmDialog } from '@/shared/hooks'
import { useCan } from '@/shared/hooks/useCan'

import {
	BackButton,
	Badge,
	Button,
	Card,
	ConfirmDialog,
	Spinner,
} from '@/components/ui'
import { ExpenseFormModal } from '@/features/expenses/modal/ExpenseFormModal'

export const ExpenseDetailsPage = () => {
	const { can } = useCan()
	const isEmployee = can(['MANAGER', 'ADMIN'])
	const isAdmin = can(['ADMIN'])

	const navigate = useNavigate()

	const [isEditOpen, setIsEditOpen] = useState(false)

	const { id } = useParams<{ id: string }>()
	const { data: expense, isLoading } = useExpenseById(id || '')

	const deleteMutation = useDeleteExpense()

	const confirmDialog = useConfirmDialog()

	useBreadcrumbs(['Рабочее пространство', 'Расходы', 'Детали расхода'])

	if (isLoading) {
		return (
			<div className='flex items-center justify-center min-h-[400px]'>
				<Spinner />
			</div>
		)
	}

	if (!expense) {
		return (
			<div className='flex flex-col items-center justify-center min-h-[400px] gap-4'>
				<p className='text-lg text-muted'>Расход не найден</p>
				<BackButton onClick={() => navigate(routes.expenses.list)} />
			</div>
		)
	}

	const typeConfig = EXPENSE_TYPE_MAP[expense.type]

	const handleDelete = () => {
		confirmDialog.open(async () => {
			try {
				await deleteMutation.mutateAsync(expense.id)
				toast.success('Расход удален')
				navigate(-1)
			} catch (error) {
				toast.error(getApiErrorMessage(error) || 'Ошибка удаления')
				throw error
			}
		})
	}

	return (
		<div className='space-y-6'>
			<BackButton onClick={() => navigate(routes.expenses.list)} />

			<Card>
				<div className='flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4'>
					<div>
						<div className='flex items-center gap-3 flex-wrap'>
							<h1 className='text-2xl font-bold'>
								{formatCurrency(expense.amount)}
							</h1>
							<Badge variant={typeConfig.variant}>{typeConfig.label}</Badge>
						</div>
						<div className='mt-2 text-sm text-muted font-medium'>
							Создал: {expense.author.name}
						</div>
						<div className='mt-3 text-xs text-muted/70'>
							<div>Дата создания: {formatDate(expense.createdAt)}</div>
							<div>
								Последний раз редактировали: {formatDate(expense.updatedAt)}
							</div>
						</div>
					</div>
					<div className='flex gap-2 shrink-0'>
						{isEmployee && (
							<Button
								variant='outline'
								size='sm'
								onClick={() => setIsEditOpen(true)}
							>
								Редактировать
							</Button>
						)}

						{isAdmin && (
							<Button
								variant='danger'
								size='sm'
								onClick={handleDelete}
								disabled={deleteMutation.isPending}
							>
								Удалить
							</Button>
						)}
					</div>
				</div>
			</Card>

			<Card>
				<h2 className='text-lg font-semibold mb-4'>Информация</h2>
				<div className='space-y-4'>
					<div>
						<div className='text-xs font-medium text-muted uppercase tracking-wider mb-1'>
							Тип расхода
						</div>
						<div className='text-sm'>{typeConfig.label}</div>
					</div>

					<div>
						<div className='text-xs font-medium text-muted uppercase tracking-wider mb-1'>
							Сумма
						</div>
						<div className='text-sm font-medium'>
							{formatCurrency(expense.amount)}
						</div>
					</div>

					{expense.comments && (
						<div>
							<div className='text-xs font-medium text-muted uppercase tracking-wider mb-1'>
								Комментарий
							</div>
							<div className='text-sm whitespace-pre-wrap'>
								{expense.comments}
							</div>
						</div>
					)}

					{expense.notes.length > 0 && (
						<div>
							<div className='text-xs font-medium text-muted uppercase tracking-wider mb-2'>
								Заметки
							</div>
							<ul className='space-y-2'>
								{expense.notes.map((note, index) => (
									<li
										key={index}
										className='text-sm bg-wash/50 p-2 rounded border border-edge'
									>
										<span className='text-muted'>{index + 1}.</span> {note}
									</li>
								))}
							</ul>
						</div>
					)}

					{expense.comments === null && expense.notes.length === 0 && (
						<div className='text-sm text-muted'>
							Комментарии и заметки не добавлены
						</div>
					)}
				</div>
			</Card>

			{expense.car && (
				<Card>
					<h2 className='text-lg font-semibold mb-4'>Машина</h2>
					<button
						onClick={() => navigate(routes.cars.details(expense.car!.id))}
						className='w-full p-4 border border-edge rounded-lg hover:bg-wash/50 transition-colors text-left group cursor-pointer'
					>
						<div className='text-sm font-semibold text-accent group-hover:underline'>
							{expense.car.make} {expense.car.model} {expense.car.year}
						</div>
						<div className='text-xs text-muted mt-1 font-mono'>
							{expense.car.licensePlate || 'Без номера'} ·{' '}
							{expense.car.vin || 'Без VIN'} ·{' '}
							{expense.car.color || 'Цвет не указан'}
						</div>
						<div className='text-xs text-muted mt-2'>
							Открыть карточку машины →
						</div>
					</button>
				</Card>
			)}

			{isEmployee && (
				<ExpenseFormModal
					expense={expense}
					isOpen={isEditOpen}
					onClose={() => setIsEditOpen(false)}
				/>
			)}

			{isAdmin && (
				<ConfirmDialog
					isOpen={confirmDialog.isOpen}
					onClose={confirmDialog.close}
					onConfirm={confirmDialog.handleConfirm}
					title='Удалить расход?'
					message={`Расход «${formatCurrency(expense.amount)}» будет удален. Это действие нельзя отменить.`}
					confirmText='Удалить'
					variant='danger'
					isLoading={confirmDialog.isLoading}
				/>
			)}
		</div>
	)
}
