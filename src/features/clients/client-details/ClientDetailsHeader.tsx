import { useState } from 'react'
import toast from 'react-hot-toast'

import { useDeleteClient } from '@/entities/client'
import { getApiErrorMessage } from '@/shared/api/api-error'
import { useConfirmDialog } from '@/shared/hooks'
import { useCan } from '@/shared/hooks/useCan'
import { formatDate, formatFullName, formatPhone } from '@/shared/utils'

import { Button, Card, ConfirmDialog } from '@/components/ui'
import { ClientFormModal } from '@/features/clients/modal/ClientFormModal'

import type { ClientDetails } from '@/entities/client/types'

interface ClientDetailsHeaderProps {
	client: ClientDetails
	navigate: () => void
}

export const ClientDetailsHeader = ({
	client,
	navigate,
}: ClientDetailsHeaderProps) => {
	const [isEditOpen, setIsEditOpen] = useState(false)

	const deleteMutation = useDeleteClient()

	const confirmDialog = useConfirmDialog()

	const { can } = useCan()
	const isEmployee = can(['MANAGER', 'ADMIN'])
	const isAdmin = can(['ADMIN'])

	const handleDelete = () => {
		confirmDialog.open(async () => {
			try {
				await deleteMutation.mutateAsync(client.id)
				toast.success('Клиент удален')
				navigate()
			} catch (error) {
				toast.error(getApiErrorMessage(error) || 'Ошибка удаления')
				throw error
			}
		})
	}

	return (
		<Card className='p-4 md:p-6'>
			<div className='flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4'>
				<div>
					<h1 className='text-2xl font-bold'>
						{formatFullName(
							client.lastName,
							client.firstName,
							client.middleName,
						)}
					</h1>
					<div className='mt-2 space-y-1'>
						<div className='text-sm text-muted'>
							<span className='font-medium'>Телефон:</span>{' '}
							{formatPhone(client.phone)}
						</div>
						{client.email && (
							<div className='text-sm text-muted'>
								<span className='font-medium'>Email:</span> {client.email}
							</div>
						)}
					</div>

					<div className='mt-3 text-xs text-muted/70'>
						<div>Дата создания: {formatDate(client.createdAt)}</div>
						<div>
							Последний раз редактировали: {formatDate(client.updatedAt)}
						</div>
					</div>
				</div>

				<div className='flex gap-2'>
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

			{isEmployee && (
				<ClientFormModal
					isOpen={isEditOpen}
					onClose={() => setIsEditOpen(false)}
					client={client}
				/>
			)}

			{isAdmin && (
				<ConfirmDialog
					isOpen={confirmDialog.isOpen}
					onClose={confirmDialog.close}
					onConfirm={confirmDialog.handleConfirm}
					title='Удалить клиента?'
					message={`Клиент «${formatFullName(client.lastName, client.firstName, client.middleName)}» будет удален. Это действие нельзя отменить.`}
					confirmText='Удалить'
					variant='danger'
					isLoading={confirmDialog.isLoading}
				/>
			)}
		</Card>
	)
}
