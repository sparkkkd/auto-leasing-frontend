import { cn } from '@/shared/utils'

import { Badge, Button, Card } from '@/components/ui'
import { BaseSkeleton } from '@/components/ui/BaseSkeleton'

import { USER_ROLE_MAP } from '@/entities/user'
import type { User } from '@/entities/user/types'
import { DeleteIcon, EditIcon, PlayOffIcon } from '@/shared/icons'
import { PlayIcon } from '@/shared/icons/PlayIcon'

interface EmployeesCardsProps {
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

export const EmployeesCards = ({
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
}: EmployeesCardsProps) => {
	return (
		<div className={cn(className)}>
			{isLoading ? (
				Array.from({ length: 5 }).map((_, i) => (
					<div key={i} className='p-4 space-y-3'>
						<BaseSkeleton className='w-3/4 h-5' />
						<BaseSkeleton className='w-1/2 h-4' />
						<div className='flex gap-2'>
							<BaseSkeleton className='w-16 h-5' />
							<BaseSkeleton className='w-20 h-5' />
						</div>
					</div>
				))
			) : users.length === 0 ? (
				<div className='p-8 text-center text-muted'>Сотрудники не найдены</div>
			) : (
				<div className='flex flex-col gap-y-4'>
					{users.map((user) => (
						<EmployeeCard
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
				</div>
			)}
		</div>
	)
}

interface EmployeeCardProps {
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

const EmployeeCard = ({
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
}: EmployeeCardProps) => {
	const roleMeta = USER_ROLE_MAP[user.role]

	return (
		<Card className={cn('p-4', isFetching && 'opacity-50 pointer-events-none')}>
			<div className='flex items-start justify-between gap-x-3'>
				<div className='min-w-0 flex-1'>
					<div
						className={cn(
							'text-base font-semibold truncate',
							isCurrent && 'text-accent',
						)}
					>
						{user.name}
					</div>
					<div
						className={cn(
							'text-sm text-muted mt-1 truncate',
							isCurrent && 'text-accent/70',
						)}
					>
						{user.email}
					</div>
				</div>
				<Badge
					variant={user.isActive ? 'success' : 'default'}
					className='text-[11px] shrink-0'
				>
					{user.isActive ? 'Активен' : 'Заблокирован'}
				</Badge>
			</div>

			<div className='mt-3 pt-3 border-t border-edge flex items-center gap-x-2'>
				<Badge variant={roleMeta.variant} className='text-[11px]'>
					{roleMeta.label}
				</Badge>
			</div>

			{isAdmin && (
				<div className='mt-3 pt-3 border-t border-edge flex flex-wrap gap-2'>
					<Button variant='outline' size='sm' onClick={() => onEdit(user)}>
						<EditIcon className='w-4 h-4' />
					</Button>

					{!isCurrent && (
						<>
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

							<Button
								size='sm'
								variant='danger'
								onClick={() => onDelete(user)}
								disabled={deletePending}
							>
								<DeleteIcon className='w-4 h-4' />
							</Button>
						</>
					)}
				</div>
			)}
		</Card>
	)
}
