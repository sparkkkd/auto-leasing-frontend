import { cn } from '@/shared/utils'

interface BurgerButtonProps {
	className?: string
	onClick: () => void
}

export const BurgerButton = ({ className, onClick }: BurgerButtonProps) => {
	return (
		<button
			className={cn(
				'lg:hidden py-2 px-2.5 hover:bg-wash rounded-full transition-colors glass-dark',
				className,
			)}
			onClick={onClick}
			aria-label='Открыть меню'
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
		</button>
	)
}
