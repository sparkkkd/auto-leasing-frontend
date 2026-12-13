import { forwardRef } from 'react'

import { cn } from '@/shared/utils'
import { Link } from 'react-router-dom'

interface CardProps {
	padding?: 'sm' | 'md' | 'lg' | 'none'
	linkSrc?: string
	isClean?: boolean
	children: React.ReactNode
	className?: string
	onClick?: () => void
}

const paddingStyles: Record<string, string> = {
	sm: 'p-4',
	md: 'p-6',
	lg: 'p-8',
	none: '',
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
	({ padding = 'md', linkSrc, className, children, isClean, onClick }, ref) => {
		if (linkSrc) {
			return (
				<div
					ref={ref}
					className={cn(
						'rounded-xl relative',
						!isClean && 'bg-white border border-edge shadow-soft',
						paddingStyles[padding],
						className,
					)}
					onClick={onClick}
				>
					{linkSrc && <Link to={linkSrc}>{children}</Link>}
				</div>
			)
		}

		return (
			<div
				ref={ref}
				className={cn(
					'rounded-xl relative shadow-soft',
					!isClean && 'bg-white border border-edge/70 shadow-soft',
					paddingStyles[padding],
					className,
				)}
				onClick={onClick}
			>
				{children}
			</div>
		)
	},
)

Card.displayName = 'Card'
