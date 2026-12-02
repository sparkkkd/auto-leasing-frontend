interface PlusIconProps {
	color?: string
}

export const PlusIcon = ({ color = '#216748' }: PlusIconProps) => {
	return (
		<svg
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
				stroke={color}
			/>
			<path
				d='M8 3.33334V12.6667'
				strokeWidth='1.13333'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke={color}
			/>
		</svg>
	)
}
