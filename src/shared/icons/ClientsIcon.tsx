interface ClientsIconProps {
	color?: string
	size?: string
}

export const ClientsIcon = ({ color, size }: ClientsIconProps) => {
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
				d='M13.5 15.75C13.5 14.1587 12.8679 12.6326 11.7426 11.5074C10.6174 10.3821 9.0913 9.75 7.5 9.75C5.9087 9.75 4.38258 10.3821 3.25736 11.5074C2.13214 12.6326 1.5 14.1587 1.5 15.75'
				strokeWidth='1.275'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke={color ? color : 'currentColor'}
			/>
			<path
				d='M11.25 6C11.25 8.07107 9.57107 9.75 7.5 9.75C5.42893 9.75 3.75 8.07107 3.75 6C3.75 3.92893 5.42893 2.25 7.5 2.25C9.57107 2.25 11.25 3.92893 11.25 6Z'
				strokeWidth='1.275'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke={color ? color : 'currentColor'}
			/>
			<path
				d='M16.5 15C16.5 12.4725 15 10.125 13.5 8.99999C13.9931 8.63007 14.3873 8.14431 14.6479 7.5857C14.9085 7.02708 15.0274 6.41285 14.994 5.79734C14.9606 5.18184 14.7761 4.58406 14.4566 4.05689C14.1371 3.52973 13.6927 3.08944 13.1625 2.77499'
				strokeWidth='1.275'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke={color ? color : 'currentColor'}
			/>
		</svg>
	)
}
