import clsx from 'clsx'
import { forwardRef } from 'react'

import arrowUpIcon from '@/assets/arrow-up.svg'
import { Link } from 'react-router-dom'

interface CardProps {
	padding?: 'sm' | 'md' | 'lg' | 'none'
	linkSrc?: string
	children: React.ReactNode
	className?: string
}

const paddingStyles: Record<string, string> = {
	sm: 'p-4',
	md: 'p-6',
	lg: 'p-8',
	none: '',
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
	({ padding = 'md', linkSrc, className, children, ...props }, ref) => {
		if (linkSrc) {
			return (
				<div
					ref={ref}
					className={clsx(
						'bg-white rounded-xl shadow-soft relative',
						paddingStyles[padding],
						className,
					)}
					{...props}
				>
					{linkSrc && (
						<Link to={linkSrc}>
							<img src={arrowUpIcon} className='absolute right-4 top-[19px]' />
						</Link>
					)}
					{children}
				</div>
			)
		}

		return (
			<div
				ref={ref}
				className={clsx(
					'bg-white text-dark rounded-xl shadow-soft relative',
					paddingStyles[padding],
					className,
				)}
				{...props}
			>
				{children}
			</div>
		)
	},
)

Card.displayName = 'Card'
