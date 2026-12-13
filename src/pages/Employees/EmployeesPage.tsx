import { useState } from 'react'
import toast from 'react-hot-toast'

import {
	useActivateUser,
	useDeactivateUser,
	useDeleteUserPermanently,
	useUsers,
} from '@/entities/user/hooks'
import { useAuth } from '@/features/auth/useAuth'
import { getApiErrorMessage } from '@/shared/api/api-error'
import { useConfirmDialog, useDebounce } from '@/shared/hooks'
import { useCan } from '@/shared/hooks/useCan'
import { useMediaQuery } from '@/shared/hooks/useMediaQuery'
import { cn } from '@/shared/utils'

import {
	Badge,
	Button,
	Card,
	ConfirmDialog,
	Pagination,
	SearchInput,
} from '@/components/ui'
import { EmployeesCards } from '@/features/employees/EmployeesCards'
import { EmployeesTable } from '@/features/employees/EmployeesTable'
import { EmployeeFormModal } from '@/features/employees/modal/EmployeeFormModal'

import type { User } from '@/entities/user/types'

const LIMIT = 15

export const EmployeesPage = () => {
	const [isFormOpen, setIsFormOpen] = useState(false)
	const [editingUser, setEditingUser] = useState<User | null>(null)
	const [currentPage, setCurrentPage] = useState(1)
	const [searchInput, setSearchInput] = useState('')

	const isMobile = useMediaQuery('(max-width: 768px)')
	const debouncedSearch = useDebounce(searchInput, 400)

	const { data, isLoading, isFetching } = useUsers({
		page: currentPage,
		limit: LIMIT,
		search: debouncedSearch || undefined,
	})

	const users = data?.data ?? []
	const totalItems = data?.total ?? 0
	const totalPages = data?.totalPages ?? 1

	const deactivateMutation = useDeactivateUser()
	const activateMutation = useActivateUser()
	const deleteMutation = useDeleteUserPermanently()

	const deactivateDialog = useConfirmDialog()
	const deleteDialog = useConfirmDialog()

	const { user: currentUser } = useAuth()
	const currentUserId = currentUser?.id

	const { can } = useCan()
	const isAdmin = can(['ADMIN'])

	const handlePageChange = (page: number) => {
		setCurrentPage(page)
		window.scrollTo({ top: 0, behavior: 'smooth' })
	}

	const handleSearchChange = (value: string) => {
		setSearchInput(value)
		setCurrentPage(1)
	}

	const handleClearSearch = () => {
		setSearchInput('')
		setCurrentPage(1)
	}

	const handleEdit = (user: User) => {
		setEditingUser(user)
		setIsFormOpen(true)
	}

	const handleCreate = () => {
		setEditingUser(null)
		setIsFormOpen(true)
	}

	const handleToggleActive = async (user: User) => {
		if (user.isActive) {
			deactivateDialog.open(async () => {
				try {
					await deactivateMutation.mutateAsync(user.id)
					toast.success(`${user.name} деактивирован`)
				} catch (error) {
					toast.error(getApiErrorMessage(error) || 'Ошибка деактивации')
					throw error
				}
			})
		} else {
			try {
				await activateMutation.mutateAsync(user.id)
				toast.success(`${user.name} активирован`)
			} catch (error) {
				toast.error(getApiErrorMessage(error) || 'Ошибка активации')
			}
		}
	}

	const handleDelete = (user: User) => {
		deleteDialog.open(async () => {
			try {
				await deleteMutation.mutateAsync(user.id)
				toast.success(`${user.name} удалён навсегда`)
			} catch (error) {
				toast.error(getApiErrorMessage(error) || 'Ошибка удаления')
				throw error
			}
		})
	}

	return (
		<div>
			<div className={cn('flex items-center gap-x-2', 'lg:justify-between')}>
				<h1 className='ml-1 text-2xl font-semibold'>Сотрудники</h1>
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

			<SearchInput
				className='mt-4'
				value={searchInput}
				handleClear={handleClearSearch}
				onChange={handleSearchChange}
				placeholder='Поиск по имени или логину'
			/>

			{isAdmin && (
				<Button className='mt-4 text-white text-sm' onClick={handleCreate}>
					Новый сотрудник
				</Button>
			)}

			<Card padding='none' isClean={isMobile} className='mt-4'>
				<EmployeesTable
					className='hidden md:table'
					users={users}
					isLoading={isLoading}
					isFetching={isFetching}
					isAdmin={isAdmin}
					currentUserId={currentUserId}
					deactivatePending={deactivateMutation.isPending}
					activatePending={activateMutation.isPending}
					deletePending={deleteMutation.isPending}
					onEdit={handleEdit}
					onToggleActive={handleToggleActive}
					onDelete={handleDelete}
				/>

				<EmployeesCards
					className='md:hidden'
					users={users}
					isLoading={isLoading}
					isFetching={isFetching}
					isAdmin={isAdmin}
					currentUserId={currentUserId}
					deactivatePending={deactivateMutation.isPending}
					activatePending={activateMutation.isPending}
					deletePending={deleteMutation.isPending}
					onEdit={handleEdit}
					onToggleActive={handleToggleActive}
					onDelete={handleDelete}
				/>
			</Card>

			<Pagination
				currentPage={currentPage}
				totalPages={totalPages}
				totalItems={totalItems}
				limit={LIMIT}
				onPageChange={handlePageChange}
			/>

			{isAdmin && (
				<>
					<EmployeeFormModal
						isOpen={isFormOpen}
						onClose={() => {
							setIsFormOpen(false)
							setEditingUser(null)
						}}
						user={editingUser}
					/>

					<ConfirmDialog
						isOpen={deactivateDialog.isOpen}
						onClose={deactivateDialog.close}
						onConfirm={deactivateDialog.handleConfirm}
						title='Заблокировать сотрудника?'
						message='Сотрудник не сможет войти в систему, но все его данные и история действий сохранятся.'
						confirmText='Заблокировать'
						variant='danger'
						isLoading={deactivateDialog.isLoading}
					/>

					<ConfirmDialog
						isOpen={deleteDialog.isOpen}
						onClose={deleteDialog.close}
						onConfirm={deleteDialog.handleConfirm}
						title='Удалить сотрудника навсегда?'
						message='Это действие нельзя отменить. Все расходы этого сотрудника станут анонимными.'
						confirmText='Удалить навсегда'
						variant='danger'
						isLoading={deleteDialog.isLoading}
					/>
				</>
			)}
		</div>
	)
}
