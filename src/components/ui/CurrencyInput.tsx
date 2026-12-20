import { forwardRef, useEffect, useState } from 'react'

interface CurrencyInputProps extends Omit<
	React.InputHTMLAttributes<HTMLInputElement>,
	'value' | 'onChange'
> {
	value: string | number | undefined
	onChange: (value: string) => void
}

export const CurrencyInput = forwardRef<HTMLInputElement, CurrencyInputProps>(
	({ value, onChange, className, ...props }, ref) => {
		const [displayValue, setDisplayValue] = useState('')

		useEffect(() => {
			if (value === '' || value === null || value === undefined) {
				setDisplayValue('')
			} else {
				const num = parseFloat(String(value).replace(',', '.'))
				if (!isNaN(num)) {
					setDisplayValue(
						new Intl.NumberFormat('ru-RU').format(Math.round(num)),
					)
				} else {
					setDisplayValue('')
				}
			}
		}, [value])

		const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
			const raw = e.target.value.replace(/[^\d.,]/g, '').replace(',', '.')

			const num = parseFloat(raw)

			if (!isNaN(num)) {
				const rounded = Math.round(num)
				setDisplayValue(new Intl.NumberFormat('ru-RU').format(rounded))
				onChange(String(rounded))
			} else if (raw === '' || raw === '.') {
				setDisplayValue('')
				onChange('')
			} else {
				setDisplayValue(raw)
			}
		}

		return (
			<input
				ref={ref}
				type='text'
				inputMode='decimal'
				value={displayValue}
				onChange={handleChange}
				className={className}
				{...props}
			/>
		)
	},
)
