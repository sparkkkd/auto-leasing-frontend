import { cn } from '@/shared/utils'
import { motion } from 'framer-motion'

interface BurgerButtonProps {
	className?: string
	isMenuOpen: boolean
	onClick: () => void
}

export const BurgerButton = ({
	className,
	onClick,
	isMenuOpen,
}: BurgerButtonProps) => {
	return (
		<motion.button
			className={cn(
				'lg:hidden py-2 px-2 hover:bg-wash rounded-full transition-colors glass-dark',
				className,
			)}
			onClick={onClick}
			aria-label='Открыть меню'
			animate={{
				y: isMenuOpen ? '-100%' : '8px',
				opacity: isMenuOpen ? 0 : 1,
				transition: {
					duration: 0.3,
				},
			}}
		>
			<svg
				width='24'
				height='24'
				viewBox='0 0 24 24'
				fill='none'
				stroke='currentColor'
				strokeWidth='2'
				strokeLinecap='round'
				strokeLinejoin='round'
			>
				<line x1='3' y1='12' x2='21' y2='12'></line>
				<line x1='3' y1='6' x2='21' y2='6'></line>
				<line x1='3' y1='18' x2='21' y2='18'></line>
			</svg>
		</motion.button>
	)
}
