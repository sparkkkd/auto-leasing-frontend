interface InvestorsIconProps {
	color?: string
}

export const InvestorsIcon = ({ color }: InvestorsIconProps) => {
	return (
		<svg
			width='18'
			height='18'
			viewBox='0 0 18 18'
			fill='none'
			xmlns='http://www.w3.org/2000/svg'
		>
			<path
				d='M7.5 13.5V8.25'
				strokeWidth='1.275'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke={color ? color : 'currentColor'}
			/>
			<path
				d='M8.34 1.6485C8.5458 1.54854 8.77173 1.49697 9.00052 1.49775C9.22931 1.49853 9.45489 1.55164 9.66 1.653L15.5595 4.53825C15.9165 4.713 15.792 5.25 15.3945 5.25H2.6055C2.208 5.25 2.08425 4.713 2.4405 4.53825L8.34 1.6485Z'
				strokeWidth='1.275'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke={color ? color : 'currentColor'}
			/>
			<path
				d='M10.5 13.5V8.25'
				strokeWidth='1.275'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke={color ? color : 'currentColor'}
			/>
			<path
				d='M13.5 13.5V8.25'
				strokeWidth='1.275'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke={color ? color : 'currentColor'}
			/>
			<path
				d='M2.25 16.5H15.75'
				strokeWidth='1.275'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke={color ? color : 'currentColor'}
			/>
			<path
				d='M4.5 13.5V8.25'
				strokeWidth='1.275'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke={color ? color : 'currentColor'}
			/>
		</svg>
	)
}
