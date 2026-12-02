interface DocumentsIconProps {
	color?: string
}

export const DocumentsIcon = ({ color }: DocumentsIconProps) => {
	return (
		<svg
			width='18'
			height='18'
			viewBox='0 0 18 18'
			fill='none'
			xmlns='http://www.w3.org/2000/svg'
		>
			<path
				d='M11.25 1.5H8.25C7.85218 1.5 7.47064 1.65804 7.18934 1.93934C6.90804 2.22064 6.75 2.60218 6.75 3V11.25C6.75 11.6478 6.90804 12.0294 7.18934 12.3107C7.47064 12.592 7.85218 12.75 8.25 12.75H14.25C14.6478 12.75 15.0294 12.592 15.3107 12.3107C15.592 12.0294 15.75 11.6478 15.75 11.25V6'
				strokeWidth='1.275'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke={color ? color : 'currentColor'}
			/>
			<path
				d='M12.5295 2.02951C12.3617 1.86115 12.1623 1.72767 11.9427 1.63679C11.7231 1.54591 11.4877 1.49942 11.25 1.50001V5.25001C11.25 5.44892 11.329 5.63968 11.4697 5.78034C11.6103 5.92099 11.8011 6.00001 12 6.00001H15.75C15.7506 5.76234 15.7041 5.52691 15.6132 5.3073C15.5223 5.08769 15.3889 4.88826 15.2205 4.72051L12.5295 2.02951Z'
				strokeWidth='1.275'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke={color ? color : 'currentColor'}
			/>
			<path
				d='M3.75 5.25C3.35218 5.25 2.97064 5.40804 2.68934 5.68934C2.40804 5.97064 2.25 6.35218 2.25 6.75V15C2.25 15.3978 2.40804 15.7794 2.68934 16.0607C2.97064 16.342 3.35218 16.5 3.75 16.5H9.75C10.0133 16.5 10.272 16.4307 10.5 16.299C10.728 16.1674 10.9174 15.978 11.049 15.75'
				strokeWidth='1.275'
				strokeLinecap='round'
				strokeLinejoin='round'
				stroke={color ? color : 'currentColor'}
			/>
		</svg>
	)
}
