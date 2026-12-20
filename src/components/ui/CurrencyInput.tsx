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
				const raw = String(value).replace(/\s/g, '')
				setDisplayValue(
					raw ? new Intl.NumberFormat('ru-RU').format(Number(raw)) : '',
				)
			}
		}, [value])

		const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
			const rawValue = e.target.value.replace(/[^\d]/g, '')
			const formatted = rawValue
				? new Intl.NumberFormat('ru-RU').format(Number(rawValue))
				: ''

			setDisplayValue(formatted)

			onChange(rawValue)
		}

		return (
			<input
				ref={ref}
				type='text'
				inputMode='numeric'
				value={displayValue}
				onChange={handleChange}
				className={className}
				{...props}
			/>
		)
	},
)
