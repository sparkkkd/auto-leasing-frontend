import { forwardRef } from 'react'

import arrowUpIcon from '@/assets/arrow-up.svg'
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
						!isClean && 'bg-white shadow-soft border border-edge',
						paddingStyles[padding],
						className,
					)}
					onClick={onClick}
				>
					{linkSrc && (
						<Link to={linkSrc}>
							<img
								src={arrowUpIcon}
								className={cn(
									'absolute top-1.5 right-1.5',
									'lg:right-4 lg:top-[19px]',
								)}
							/>
						</Link>
					)}
					{children}
				</div>
			)
		}

		return (
			<div
				ref={ref}
				className={cn(
					'rounded-xl relative',
					!isClean && 'bg-white shadow-soft border border-edge',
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
