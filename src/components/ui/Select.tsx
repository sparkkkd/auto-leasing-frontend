import { useTheme } from '@/shared/hooks/useTheme'
import type { ReactNode } from 'react'
import ReactSelect, { type SingleValue, type StylesConfig } from 'react-select'

export type SelectOption = {
	value: string
	label: string
}

interface SelectProps {
	value?: string | null
	onChange?: (value: string) => void
	isError?: boolean
	className?: string
	options: SelectOption[]
	placeholder?: string
	isClearable?: boolean
	isSearchable?: boolean
	isDisabled?: boolean
	isMobile?: boolean
	usePortal?: boolean
	noOptionsMessage?: string | ReactNode
}

export const Select = ({
	value,
	onChange,
	options = [],
	isError = false,
	className,
	isMobile,
	noOptionsMessage,
	usePortal = false,
	...props
}: SelectProps) => {
	const { theme } = useTheme()
	const isDark = theme === 'dark'

	const c = isDark
		? {
				ink: '#F5F7F2',
				muted: '#A8B5AC',
				mutedAlpha: 'rgba(168, 181, 172, 0.5)',
				edge: '#3a3a3a43',
				white: '#212121',
				accent: '#FF8438',
				red: '#EF5350',
				redAlpha: 'rgba(239, 83, 80, 0.2)',
				washAlpha: 'rgba(28, 28, 28, 0.6)',
				shadow: '0 2px 6px 0 rgba(0, 0, 0, 0.3)',
			}
		: {
				ink: '#1C1C1C',
				muted: '#566157',
				mutedAlpha: 'rgba(86, 97, 87, 0.5)',
				edge: '#DCE1D8',
				white: '#FFFFFF',
				accent: '#FF8438',
				red: '#9B4245',
				redAlpha: 'rgba(155, 66, 69, 0.2)',
				washAlpha: 'rgba(245, 247, 242, 0.6)',
				shadow: '0 2px 6px 0 rgba(24, 37, 19, 0.05)',
			}

	const selectedOption = options.find((opt) => opt.value === value) || null

	const handleChange = (option: SingleValue<SelectOption>) => {
		if (onChange) {
			onChange(option?.value || '')
		}
	}

	const customStyles: StylesConfig<SelectOption, false> = {
		control: (provided, state) => ({
			...provided,
			backgroundColor: state.isDisabled ? c.washAlpha : c.white,
			borderColor: isError ? c.red : state.isFocused ? c.mutedAlpha : c.edge,
			borderWidth: '1px',
			borderRadius: '0.5rem',
			minHeight: '38px',
			padding: '0px 12px',
			fontSize: isMobile ? '16px' : '0.875rem',
			transition: 'all 0.15s ease-in-out',

			boxShadow:
				isError && state.isFocused ? `0 0 0 3px ${c.redAlpha}` : 'none',
			cursor: state.isDisabled
				? 'not-allowed !important'
				: 'pointer !important',
			pointerEvents: state.isDisabled ? 'none' : 'auto',
			'&:hover': {
				borderColor: state.isDisabled ? c.edge : isError ? c.red : c.mutedAlpha,
				cursor: state.isDisabled ? 'not-allowed' : 'pointer',
			},
		}),
		menu: (provided) => ({
			...provided,
			backgroundColor: c.white,
			border: `1px solid ${c.edge}`,
			borderRadius: '0.5rem',
			boxShadow: c.shadow,
			zIndex: 50,
			marginTop: '4px',
		}),
		menuList: (provided) => ({
			...provided,
			padding: '4px',
		}),
		option: (provided, state) => ({
			...provided,
			backgroundColor: state.isSelected
				? c.accent
				: state.isFocused
					? isDark
						? '#1C1C1C'
						: '#F5F7F2'
					: 'transparent',
			color: state.isSelected ? '#FFFFFF' : c.ink,
			cursor: 'pointer',
			borderRadius: '0.375rem',
			padding: '2px 12px',
			fontSize: isMobile ? '16px' : '0.875rem',
			transition: 'background-color 0.15s ease-in-out',
			'&:active': {
				backgroundColor: c.accent,
				color: '#FFFFFF',
			},
		}),
		input: (provided, state) => ({
			...provided,
			color: c.ink,
			fontSize: isMobile ? '16px' : '0.875rem',
			cursor: state.isDisabled ? 'not-allowed' : 'pointer',
			pointerEvents: state.isDisabled ? 'none' : 'auto',
		}),
		singleValue: (provided, state) => ({
			...provided,
			color: c.ink,
			fontSize: isMobile ? '16px' : '0.875rem',
			cursor: state.isDisabled ? 'not-allowed' : 'pointer',
			pointerEvents: state.isDisabled ? 'none' : 'auto',
		}),
		placeholder: (provided, state) => ({
			...provided,
			color: c.muted,
			fontSize: isMobile ? '16px' : '0.875rem',
			cursor: state.isDisabled ? 'not-allowed' : 'pointer',
			pointerEvents: state.isDisabled ? 'none' : 'auto',
		}),
		indicatorSeparator: () => ({ display: 'none' }),
		dropdownIndicator: (provided, state) => ({
			...provided,
			color: state.isFocused ? c.accent : '#fff',
			padding: '4px',
			transition: 'color 0.15s ease-in-out',
			'&:hover': { color: c.accent },
		}),
		clearIndicator: (provided) => ({
			...provided,
			color: '#fff',
			padding: '4px',
			transition: 'color 0.15s ease-in-out',
			'&:hover': { color: c.red },
		}),
		menuPortal: (provided) => ({
			...provided,
			zIndex: 9999,
		}),
	}

	return (
		<ReactSelect<SelectOption, false>
			className={className}
			styles={customStyles}
			value={selectedOption}
			onChange={handleChange}
			options={options}
			isMulti={false as const}
			menuPortalTarget={usePortal ? document.body : undefined}
			menuPosition={usePortal ? 'fixed' : 'absolute'}
			noOptionsMessage={
				noOptionsMessage
					? () => (
							<div className='py-2 text-center text-sm text-muted'>
								{noOptionsMessage}
							</div>
						)
					: ({ inputValue }) => (
							<div className='py-2 text-center text-sm text-muted'>
								{inputValue
									? `Ничего не найдено по запросу "${inputValue}"`
									: 'Нет доступных вариантов'}
							</div>
						)
			}
			theme={(t) => ({
				...t,
				colors: {
					...t.colors,
					primary: c.accent,
					primary25: isDark ? '#1C1C1C' : '#F5F7F2',
					primary50: c.accent,
					primary75: c.accent,
					neutral0: c.white,
					neutral80: c.ink,
					neutral20: c.edge,
				},
			})}
			{...props}
		/>
	)
}
