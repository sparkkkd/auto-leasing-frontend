import { USER_ROLE_MAP } from '@/entities/user'
import { cn } from '@/shared/utils'

import { Badge, Button } from '@/components/ui'
import { BaseSkeleton } from '@/components/ui/BaseSkeleton'
import { DeleteIcon, EditIcon, PlayOffIcon } from '@/shared/icons'

import type { User } from '@/entities/user/types'
import { PlayIcon } from '@/shared/icons/PlayIcon'

interface EmployeesTableProps {
	className?: string
	users: User[]
	isLoading: boolean
	isFetching: boolean
	isAdmin: boolean
	currentUserId?: string
	deactivatePending: boolean
	activatePending: boolean
	deletePending: boolean
	onEdit: (user: User) => void
	onToggleActive: (user: User) => void
	onDelete: (user: User) => void
}

export const EmployeesTable = ({
	className,
	users,
	isLoading,
	isFetching,
	isAdmin,
	currentUserId,
	deactivatePending,
	activatePending,
	deletePending,
	onEdit,
	onToggleActive,
	onDelete,
}: EmployeesTableProps) => {
	if (!isLoading && users.length === 0) {
		return (
			<div className='p-8 text-center text-muted'>Сотрудники не найдены</div>
		)
	}

	return (
		<table className={cn('w-full rounded-xl overflow-hidden', className)}>
			<thead>
				<tr className='bg-wash'>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/4'>
						Имя
					</th>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/4'>
						Email
					</th>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/6'>
						Роль
					</th>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/6'>
						Статус
					</th>
					{isAdmin && (
						<th className='text-right py-3 px-4 text-sm font-medium text-muted w-1/4'>
							Действия
						</th>
					)}
				</tr>
			</thead>
			<tbody>
				{isLoading
					? Array.from({ length: 5 }).map((_, i) => (
							<tr key={i} className='border-b border-edge last:border-none'>
								<td className='py-3 px-4'>
									<BaseSkeleton className='w-32 h-4' />
								</td>
								<td className='py-3 px-4'>
									<BaseSkeleton className='w-40 h-4' />
								</td>
								<td className='py-3 px-4'>
									<BaseSkeleton className='w-20 h-5' />
								</td>
								<td className='py-3 px-4'>
									<BaseSkeleton className='w-24 h-5' />
								</td>
								{isAdmin && (
									<td className='py-3 px-4'>
										<div className='flex justify-end gap-2'>
											<BaseSkeleton className='w-20 h-8' />
											<BaseSkeleton className='w-24 h-8' />
										</div>
									</td>
								)}
							</tr>
						))
					: users.map((user) => (
							<EmployeeRow
								key={user.id}
								user={user}
								isCurrent={user.id === currentUserId}
								isFetching={isFetching}
								isAdmin={isAdmin}
								deactivatePending={deactivatePending}
								activatePending={activatePending}
								deletePending={deletePending}
								onEdit={onEdit}
								onToggleActive={onToggleActive}
								onDelete={onDelete}
							/>
						))}
			</tbody>
		</table>
	)
}

interface EmployeeRowProps {
	user: User
	isCurrent: boolean
	isFetching: boolean
	isAdmin: boolean
	deactivatePending: boolean
	activatePending: boolean
	deletePending: boolean
	onEdit: (user: User) => void
	onToggleActive: (user: User) => void
	onDelete: (user: User) => void
}

const EmployeeRow = ({
	user,
	isCurrent,
	isFetching,
	isAdmin,
	deactivatePending,
	activatePending,
	deletePending,
	onEdit,
	onToggleActive,
	onDelete,
}: EmployeeRowProps) => {
	const roleMeta = USER_ROLE_MAP[user.role]

	return (
		<tr
			className={cn(
				'border-b border-edge/50 last:border-b-0 hover:bg-wash/50 transition-colors duration-200',
				isFetching && 'opacity-50 pointer-events-none',
			)}
		>
			<td className='py-3 px-4'>
				<div className='text-sm font-medium'>{user.name}</div>
			</td>
			<td className='py-3 px-4 text-sm text-muted'>{user.email}</td>
			<td className='py-3 px-4'>
				<Badge variant={roleMeta.variant} className='text-[11px]'>
					{roleMeta.label}
				</Badge>
			</td>
			<td className='py-3 px-4'>
				<Badge
					variant={user.isActive ? 'success' : 'default'}
					className='text-[11px]'
				>
					{user.isActive ? 'Активен' : 'Заблокирован'}
				</Badge>
			</td>
			{isAdmin && (
				<td className='py-3 px-4'>
					<div className='flex items-center justify-end gap-2'>
						<Button variant='outline' size='sm' onClick={() => onEdit(user)}>
							<EditIcon className='w-4 h-4' />
						</Button>
						<Button
							size='sm'
							variant={user.isActive ? 'warning' : 'success'}
							onClick={() => onToggleActive(user)}
							disabled={deactivatePending || activatePending}
						>
							{user.isActive ? (
								<PlayOffIcon className='w-4 h-4' />
							) : (
								<PlayIcon className='w-4 h-4' />
							)}
						</Button>
						{!isCurrent && (
							<Button
								size='sm'
								variant='danger'
								onClick={() => onDelete(user)}
								disabled={deletePending}
							>
								<DeleteIcon className='w-4 h-4' />
							</Button>
						)}
					</div>
				</td>
			)}
		</tr>
	)
}
