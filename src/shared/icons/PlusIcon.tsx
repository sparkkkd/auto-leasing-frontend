interface PlusIconProps {
	className?: string
	color?: string
}

export const PlusIcon = ({ color, className }: PlusIconProps) => {
	return (
		<svg
			className={className}
			width='16'
			height='16'
			viewBox='0 0 16 16'
			fill='none'
			xmlns='http://www.w3.org/2000/svg'
		>
			<path
				d='M3.33337 8H12.6667'
				strokeWidth='1.13333'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke={color || 'currentColor'}
			/>
			<path
				d='M8 3.33334V12.6667'
				strokeWidth='1.13333'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke={color || 'currentColor'}
			/>
		</svg>
	)
}
