interface CarsIconProps {
	color?: string
	size?: string
}

export const CarsIcon = ({ color, size }: CarsIconProps) => {
	return (
		<svg
			className={size && `w-[${size}px] h-[${size}px]`}
			width='18'
			height='18'
			viewBox='0 0 18 18'
			fill='none'
			xmlns='http://www.w3.org/2000/svg'
		>
			<path
				d='M15.75 6L14.25 7.5L13.125 4.725C13.0189 4.441 12.8292 4.19582 12.581 4.02176C12.3328 3.84771 12.0377 3.75296 11.7345 3.75H6.3C5.99438 3.74298 5.69391 3.82951 5.43883 3.998C5.18375 4.16649 4.98624 4.40889 4.87275 4.69275L3.75 7.5L2.25 6'
				strokeWidth='1.275'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke={color ? color : 'currentColor'}
			/>
			<path
				d='M5.25 10.5H5.2575'
				strokeWidth='1.275'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke={color ? color : 'currentColor'}
			/>
			<path
				d='M12.75 10.5H12.7575'
				strokeWidth='1.275'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke={color ? color : 'currentColor'}
			/>
			<path
				d='M3.75 7.5H14.25C15.0784 7.5 15.75 8.17157 15.75 9V12C15.75 12.8284 15.0784 13.5 14.25 13.5H3.75C2.92157 13.5 2.25 12.8284 2.25 12V9C2.25 8.17157 2.92157 7.5 3.75 7.5Z'
				strokeWidth='1.275'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke={color ? color : 'currentColor'}
			/>
			<path
				d='M3.75 13.5V15'
				strokeWidth='1.275'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke={color ? color : 'currentColor'}
			/>
			<path
				d='M14.25 13.5V15'
				strokeWidth='1.275'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke={color ? color : 'currentColor'}
			/>
		</svg>
	)
}
