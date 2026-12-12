import { cn } from '@/shared/utils'

import { InfoIcon, WarningIcon } from '@/shared/icons'

import { Button } from './Button'
import { Modal } from './Modal'

import type { ReactElement } from 'react'

type ConfirmVariant = 'danger' | 'warning' | 'info'

interface ConfirmDialogProps {
	isOpen: boolean
	onClose: () => void
	onConfirm: () => void | Promise<void>
	title: string
	message: string
	confirmText?: string
	cancelText?: string
	variant?: ConfirmVariant
	isLoading?: boolean
}

const VARIANT_STYLES: Record<
	ConfirmVariant,
	{ button: string; icon: ReactElement; iconBg: string }
> = {
	danger: {
		button: 'bg-red-600 hover:bg-red-700 text-white',
		icon: <WarningIcon className='-translate-y-[1.5px]' />,
		iconBg: 'bg-red-100 text-red-500',
	},
	warning: {
		button: 'bg-amber-500 hover:bg-amber-600 text-white',
		icon: <WarningIcon className='-translate-y-[1.5px]' />,
		iconBg: 'bg-amber-100 text-amber-600',
	},
	info: {
		button: 'bg-blue-600 hover:bg-blue-700 text-white',
		icon: <InfoIcon className='-translate-y-[1.5px]' />,
		iconBg: 'bg-blue-100 text-blue-600',
	},
}

export const ConfirmDialog = ({
	isOpen,
	onClose,
	onConfirm,
	title,
	message,
	confirmText = 'Подтвердить',
	cancelText = 'Отмена',
	variant = 'danger',
	isLoading = false,
}: ConfirmDialogProps) => {
	const styles = VARIANT_STYLES[variant]

	const handleConfirm = async () => {
		try {
			await onConfirm()
		} catch (error) {
			console.error('[ConfirmDialog] Error during confirm:', error)
		}
	}

	return (
		<Modal isOpen={isOpen} onClose={onClose} title={title} size='md'>
			<div className='space-y-4'>
				<div className='flex items-start gap-3'>
					<div
						className={cn(
							'flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-xl',
							styles.iconBg,
						)}
					>
						{styles.icon}
					</div>
					<p className='text-sm'>{message}</p>
				</div>

				<div className='flex items-center justify-end gap-2 pt-2 border-t border-edge'>
					<Button
						type='button'
						variant='outline'
						size='sm'
						onClick={onClose}
						disabled={isLoading}
					>
						{cancelText}
					</Button>
					<Button
						type='button'
						size='sm'
						className={cn('text-wash', styles.button)}
						onClick={handleConfirm}
						disabled={isLoading}
					>
						{isLoading ? 'Выполняется...' : confirmText}
					</Button>
				</div>
			</div>
		</Modal>
	)
}
