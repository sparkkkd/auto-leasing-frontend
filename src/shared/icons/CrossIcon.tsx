interface CrossIconProps {
	color?: string
	className?: string
}

export const CrossIcon = ({ color, className }: CrossIconProps) => {
	return (
		<svg
			className={className}
			width='18'
			height='18'
			viewBox='0 0 18 18'
			fill='none'
			xmlns='http://www.w3.org/2000/svg'
		>
			<path
				d='M13.5 4.5L4.5 13.5'
				strokeWidth='1.275'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke={color ? color : 'currentColor'}
			/>
			<path
				d='M4.5 4.5L13.5 13.5'
				strokeWidth='1.275'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke={color ? color : 'currentColor'}
			/>
		</svg>
	)
}
