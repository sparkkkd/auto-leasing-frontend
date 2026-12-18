import { motion } from 'framer-motion'

import { cn } from '@/shared/utils'

import { RefreshIcon } from '@/shared/icons'
import { useState } from 'react'

interface RefreshButtonProps {
	onClick: () => void
	isLoading?: boolean
	className?: string
}

export const RefreshButton = ({
	onClick,
	isLoading,
	className,
}: RefreshButtonProps) => {
	const [rotation, setRotation] = useState(0)

	const handleClick = () => {
		if (isLoading) return
		setRotation((prev) => prev + 360)

		onClick()
	}

	return (
		<motion.button
			onClick={handleClick}
			disabled={isLoading}
			className={cn(
				'p-2 rounded-lg hover:opacity-50 transition-all duration-200 cursor-pointer',
				'disabled:opacity-50 disabled:cursor-not-allowed active:border-none active:opacity-50',
				className,
			)}
			aria-label='Обновить'
			animate={{ rotateZ: rotation }}
			transition={{ duration: 0.3, ease: 'easeInOut' }}
		>
			<RefreshIcon className={cn('w-5 h-5', isLoading && 'animate-spin')} />
		</motion.button>
	)
}
