import { cn } from '@/shared/utils'
import { AnimatePresence, motion } from 'framer-motion'
import { type ReactNode, useCallback, useEffect } from 'react'

import { CrossIcon } from '@/shared/icons'
import { createPortal } from 'react-dom'

interface ModalProps {
	isOpen: boolean
	onClose: () => void
	title?: string
	children: ReactNode
	size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl'
}

const sizeStyles: Record<string, string> = {
	sm: 'max-w-sm',
	md: 'max-w-md',
	lg: 'max-w-lg',
	xl: 'max-w-xl',
	'2xl': 'max-w-2xl',
	'3xl': 'max-w-3xl',
}

export const Modal = ({
	isOpen,
	onClose,
	title,
	children,
	size = 'md',
}: ModalProps) => {
	const handleEscape = useCallback(
		(e: KeyboardEvent) => {
			if (e.key === 'Escape') onClose()
		},
		[onClose],
	)

	useEffect(() => {
		if (!isOpen) return

		document.addEventListener('keydown', handleEscape)
		document.body.style.overflow = 'hidden'

		return () => {
			document.removeEventListener('keydown', handleEscape)
			document.body.style.overflow = ''
		}
	}, [isOpen, handleEscape])

	return createPortal(
		<AnimatePresence>
			{isOpen && (
				<div
					className='fixed inset-0 z-50 flex items-center justify-center p-4'
					style={
						{
							// paddingTop: 'calc(1rem + env(safe-area-inset-top))',
							// paddingBottom: 'calc(1rem + env(safe-area-inset-bottom))',
						}
					}
				>
					<motion.div
						className='absolute inset-0 bg-ink/60 dark:bg-black/80 backdrop-blur-sm'
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						transition={{ duration: 0.2 }}
						onClick={onClose}
					/>

					<motion.div
						className={cn(
							'relative w-full',
							sizeStyles[size],
							'bg-white rounded-xl shadow-2xl',
							'overflow-y-auto',
						)}
						initial={{ opacity: 0, scale: 0.95, y: 30, filter: 'blur(2px)' }}
						animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
						exit={{
							opacity: 0,
							scale: 0.95,
							y: 30,
							filter: 'blur(2px)',
							transition: { duration: 0.3 },
						}}
						transition={{ duration: 0.3 }}
						style={{ maxHeight: 'var(--modal-max-height)' }}
					>
						{title && (
							<div className='flex items-center justify-between px-6 py-4 border-b border-edge'>
								<h2 className='text-xl font-semibold'>{title}</h2>
								<button
									type='button'
									onClick={onClose}
									className='text-muted hover:text-ink transition-colors cursor-pointer p-1 -mr-1'
								>
									<CrossIcon className='w-5 h-5' />
								</button>
							</div>
						)}
						<div className='p-6'>{children}</div>
					</motion.div>
				</div>
			)}
		</AnimatePresence>,
		document.body,
	)
}
