import { CrossIcon } from '@/shared/icons'
import { SearchIcon } from '@/shared/icons/SearchIcon'
import { cn } from '@/shared/utils'

interface SearchInputProps {
	className?: string
	value: string
	onChange: (value: string) => void
	handleClear: () => void
	placeholder?: string
}

export const SearchInput = ({
	className,
	value,
	onChange,
	handleClear,
	placeholder,
}: SearchInputProps) => {
	return (
		<div className={cn('relative', className)}>
			<input
				type='text'
				value={value}
				onChange={(e) => onChange(e.target.value)}
				placeholder={placeholder ? placeholder : 'Поиск...'}
				className={cn(
					'w-full pl-10 pr-10 py-2.5 text-sm bg-white border border-edge rounded-lg focus:outline-none focus:border-muted/50 transition-all placeholder:text-muted/50',
					value ? 'pr-10' : 'pr-4',
				)}
			/>
			<SearchIcon className='absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted pointer-events-none' />
			{value && (
				<button
					type='button'
					onClick={handleClear}
					className='absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted hover:text-ink transition-colors cursor-pointer'
				>
					<CrossIcon className='w-4 h-4' />
				</button>
			)}
		</div>
	)
}
