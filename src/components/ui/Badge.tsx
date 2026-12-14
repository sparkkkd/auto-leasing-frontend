import { cn } from '@/shared/utils'
import { type HTMLAttributes } from 'react'

export type BadgeVariant = 'default' | 'success' | 'warning' | 'danger' | 'info'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
	variant?: BadgeVariant
	isDot?: boolean
}

const variantStyles: Record<BadgeVariant, string> = {
	default: 'bg-wash text-muted',
	success: 'bg-green-bg text-green',
	warning: 'bg-red-bg text-red',
	danger: 'bg-red text-white',
	info: 'bg-blue-500 text-white dark:text-[#fff]',
}

const dotVariantStyles: Record<BadgeVariant, string> = {
	default: 'bg-muted',
	success: 'bg-green',
	warning: 'bg-dark',
	danger: 'bg-red',
	info: 'bg-white',
}

export const Badge = ({
	variant = 'default',
	className,
	children,
	isDot,
}: BadgeProps) => {
	return (
		<span
			className={cn(
				'inline-flex items-center',
				'px-[7px] py-1',
				'text-xs font-medium',
				'rounded-full',
				variantStyles[variant],
				className,
			)}
		>
			{isDot && (
				<div
					className={cn(
						'mt-[1px] mr-1.5 w-1.5 h-1.5 rounded-full',
						dotVariantStyles[variant],
					)}
				/>
			)}
			{children}
		</span>
	)
}
