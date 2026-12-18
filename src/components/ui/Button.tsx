import { type ButtonHTMLAttributes, forwardRef } from 'react'

import { Spinner } from '@/components/ui/Spinner'
import { cn } from '@/shared/utils'

type ButtonVariant =
	| 'primary'
	| 'secondary'
	| 'warning'
	| 'danger'
	| 'ghost'
	| 'outline'
	| 'success'
	| 'info'

type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: ButtonVariant
	size?: ButtonSize
	isLoading?: boolean
	leftIcon?: React.ReactNode
	rightIcon?: React.ReactNode
}

const variantStyles: Record<ButtonVariant, string> = {
	primary: 'bg-accent text-white hover:opacity-90 dark:text-[#fff]',
	secondary: 'bg-white text-ink hover:bg-gray-200',
	danger: 'bg-red text-red-bg hover:opacity-90',
	warning: 'bg-red-100 text-red hover:bg-red-200',
	ghost: 'bg-transparent text-white hover:bg-white/10',
	outline: 'bg-transparent border border-edge hover:bg-edge',
	success: 'bg-green-bg text-green hover:bg-green-100 dark:hover:bg-green-900',
	info: 'bg-blue-200 text-blue-600 hover:bg-blue-200/80',
}

const sizeStyles: Record<ButtonSize, string> = {
	sm: 'px-3 py-1.5 text-sm',
	md: 'px-4 py-2 text-base',
	lg: 'px-6 py-3 text-lg',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
	(
		{
			variant = 'primary',
			size = 'md',
			isLoading = false,
			leftIcon,
			rightIcon,
			children,
			disabled,
			className,
			...props
		},
		ref,
	) => {
		return (
			<button
				ref={ref}
				disabled={disabled || isLoading}
				className={cn(
					'inline-flex items-center justify-center gap-2',
					'font-semibold rounded-lg cursor-pointer',
					'transition duration-200',
					'hover:scale-[99.5%]',
					'active:scale-[103%]',
					'disabled:opacity-50 disabled:cursor-not-allowed',
					variantStyles[variant],
					sizeStyles[size],
					className,
				)}
				{...props}
			>
				{isLoading && <Spinner size='sm' />}
				{!isLoading && leftIcon}
				{children}
				{!isLoading && rightIcon}
			</button>
		)
	},
)

Button.displayName = 'Button'
