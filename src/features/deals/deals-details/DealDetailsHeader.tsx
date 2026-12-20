import { useState } from 'react'
import toast from 'react-hot-toast'

import { DEAL_STATUS_MAP, useDeleteDeal } from '@/entities/deal'
import { getApiErrorMessage } from '@/shared/api/api-error'
import { useConfirmDialog } from '@/shared/hooks'
import { useCan } from '@/shared/hooks/useCan'
import { formatCurrency, formatDate } from '@/shared/utils'

import { Badge, Button, Card, ConfirmDialog } from '@/components/ui'
import { DealFormModal } from '@/features/deals/modal/DealFormModal'

import type { DealDetails } from '@/entities/deal/types'

interface DealDetailsHeaderProps {
	deal: DealDetails
	navigate: () => void
	onDealUpdateSuccess?: () => void
}

export const DealDetailsHeader = ({
	deal,
	navigate,
	onDealUpdateSuccess,
}: DealDetailsHeaderProps) => {
	const [isEditOpen, setIsEditOpen] = useState(false)

	const deleteMutation = useDeleteDeal()

	const confirmDialog = useConfirmDialog()

	const { can } = useCan()
	const isEmployee = can(['MANAGER', 'ADMIN'])
	const isAdmin = can(['ADMIN'])

	const handleDelete = () => {
		confirmDialog.open(async () => {
			try {
				await deleteMutation.mutateAsync(deal.id)
				toast.success('Сделка удалена')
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
					<div className='flex items-center gap-3 flex-wrap'>
						<h1 className='text-2xl font-bold'>{deal.contractNumber}</h1>
						<Badge variant={DEAL_STATUS_MAP[deal.status]?.variant || 'default'}>
							{DEAL_STATUS_MAP[deal.status]?.label || deal.status}
						</Badge>
					</div>
					<div className='mt-2 text-sm text-muted'>
						Срок: {formatDate(deal.startDate)} — {formatDate(deal.endDate)} (
						{deal.term} мес.)
					</div>
					<div className='mt-2 text-sm text-muted'>
						Ежемесячный платеж: {formatCurrency(deal.monthlyPayment)}
					</div>
					<div className='mt-3 text-xs text-muted/70'>
						<div>Дата создания: {formatDate(deal.createdAt)}</div>
						<div>Последний раз редактировали: {formatDate(deal.updatedAt)}</div>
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

			{isEmployee && (
				<DealFormModal
					isOpen={isEditOpen}
					onClose={() => setIsEditOpen(false)}
					deal={deal}
					onSuccess={onDealUpdateSuccess}
				/>
			)}

			{isAdmin && (
				<ConfirmDialog
					isOpen={confirmDialog.isOpen}
					onClose={confirmDialog.close}
					onConfirm={confirmDialog.handleConfirm}
					title='Удалить сделку?'
					message={`Сделка «${deal.contractNumber}» будет удалена. Это действие нельзя отменить.`}
					confirmText='Удалить'
					variant='danger'
					isLoading={confirmDialog.isLoading}
				/>
			)}
		</Card>
	)
}
