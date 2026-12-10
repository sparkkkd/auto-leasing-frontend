import { useState } from 'react'
import toast from 'react-hot-toast'

import { useDeleteInvestor } from '@/entities/investor'
import { getApiErrorMessage } from '@/shared/api/api-error'
import { useConfirmDialog } from '@/shared/hooks'
import { formatPhone } from '@/shared/utils'

import { Button, Card, ConfirmDialog } from '@/components/ui'
import { InvestorFormModal } from '@/features/investors/modal/InvestorFormModal'

import type { InvestorDetails } from '@/entities/investor/types'

interface InvestorDetailsHeaderProps {
	investor: InvestorDetails
	navigate: () => void
}

export const InvestorDetailsHeader = ({
	investor,
	navigate,
}: InvestorDetailsHeaderProps) => {
	const [isEditOpen, setIsEditOpen] = useState(false)

	const deleteMutation = useDeleteInvestor()

	const confirmDialog = useConfirmDialog()

	const handleDelete = () => {
		confirmDialog.open(async () => {
			try {
				await deleteMutation.mutateAsync(investor.id)
				toast.success('Инвестор удален')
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
					<h1 className='text-2xl font-bold'>{investor.name}</h1>
					<div className='mt-2 space-y-1'>
						{investor.phone && (
							<div className='text-sm text-muted'>
								<span className='font-medium '>Телефон:</span>{' '}
								{formatPhone(investor.phone)}
							</div>
						)}
						{investor.email && (
							<div className='text-sm text-muted'>
								<span className='font-medium'>Email:</span> {investor.email}
							</div>
						)}
					</div>
				</div>
				<div className='flex gap-2'>
					<Button
						variant='outline'
						size='sm'
						onClick={() => setIsEditOpen(true)}
					>
						Редактировать
					</Button>
					<Button
						variant='danger'
						size='sm'
						onClick={handleDelete}
						disabled={deleteMutation.isPending}
					>
						Удалить
					</Button>
				</div>
			</div>

			<InvestorFormModal
				isOpen={isEditOpen}
				onClose={() => setIsEditOpen(false)}
				investor={investor}
			/>

			<ConfirmDialog
				isOpen={confirmDialog.isOpen}
				onClose={confirmDialog.close}
				onConfirm={confirmDialog.handleConfirm}
				title='Удалить инвестора?'
				message={`Инвестор «${investor.name}»  будет удален. Это действие нельзя отменить.`}
				confirmText='Удалить'
				variant='danger'
				isLoading={confirmDialog.isLoading}
			/>
		</Card>
	)
}
