// src/features/auth/DangerResetModal.tsx

import { Button, Modal } from '@/components/ui'

interface DangerResetModalProps {
	isOpen: boolean
	onClose: () => void
	onConfirm: () => void
	isPending: boolean
}

export const DangerResetModal = ({
	isOpen,
	onClose,
	onConfirm,
	isPending,
}: DangerResetModalProps) => {
	return (
		<Modal
			isOpen={isOpen}
			onClose={onClose}
			title='⚠️ Опасное действие'
			size='md'
		>
			<div className='space-y-4'>
				<p className='text-sm text-muted'>
					Вы вошли под учетной записью сброса. Подтверждение этого действия{' '}
					<strong>необратимо удалит ВСЕ записи</strong> в базе данных и{' '}
					<strong>все загруженные файлы</strong>.
				</p>

				<div className='p-3 bg-wash rounded-lg border border-edge'>
					<p className='text-xs text-muted'>
						После очистки будет создан пользователь по умолчанию:
					</p>
					<div className='mt-2 flex gap-2 text-sm font-mono'>
						<code className='px-2 py-0.5 bg-edge/50 rounded'>login: admin</code>
						<code className='px-2 py-0.5 bg-edge/50 rounded'>
							password: admin123
						</code>
					</div>
				</div>

				<div className='flex flex-col sm:flex-row gap-3 pt-2'>
					<Button
						variant='outline'
						onClick={onClose}
						disabled={isPending}
						className='flex-1'
					>
						Отмена
					</Button>
					<Button
						variant='danger'
						onClick={onConfirm}
						disabled={isPending}
						className='flex-1'
					>
						{isPending ? 'Очистка...' : 'Да, удалить всё'}
					</Button>
				</div>
			</div>
		</Modal>
	)
}
