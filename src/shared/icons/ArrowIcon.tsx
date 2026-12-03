interface ArrowIconProps {
	className?: string
	color?: string
}

export const ArrowIcon = ({ className, color }: ArrowIconProps) => {
	return (
		<svg
			className={className}
			viewBox='0 0 16 16'
			fill='none'
			xmlns='http://www.w3.org/2000/svg'
		>
			<path
				d='M3.33337 8H12.6667'
				strokeWidth='1.13333'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke={color ? color : 'currentColor'}
			/>
			<path
				d='M8 3.33334L12.6667 8.00001L8 12.6667'
				strokeWidth='1.13333'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke={color ? color : 'currentColor'}
			/>
		</svg>
	)
}
