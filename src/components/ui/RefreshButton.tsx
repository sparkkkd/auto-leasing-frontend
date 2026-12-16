import { RefreshIcon } from '@/shared/icons' // Твоя иконка
import { cn } from '@/shared/utils'

interface RefreshButtonProps {
	onClick: () => void
	isLoading?: boolean
	className?: string
}

export const RefreshButton = ({
	onClick,
	isLoading,
	className,
}: RefreshButtonProps) => {
	return (
		<button
			onClick={onClick}
			disabled={isLoading}
			className={cn(
				'p-2 rounded-lg hover:opacity-50 transition-all duration-200 cursor-pointer',
				'disabled:opacity-50 disabled:cursor-not-allowed active:border-none active:opacity-50',
				className,
			)}
			aria-label='Обновить'
		>
			<RefreshIcon className={cn('w-5 h-5', isLoading && 'animate-spin')} />
		</button>
	)
}
