import { ArrowIcon } from '@/shared/icons/ArrowIcon'
import { cn } from '@/shared/utils'

interface BackButtonProps {
	className?: string
	onClick: () => void
	label?: string
}

export const BackButton = ({ className, onClick, label }: BackButtonProps) => {
	return (
		<button
			onClick={onClick}
			className={cn(
				'mb-4 p-2 flex items-center gap-x-2 text-sm text-muted rounded-full hover:text-accent transition-colors cursor-pointer',
				'bg-white',
				className,
			)}
		>
			<ArrowIcon className={cn('w-6 h-6 rotate-y-180 ', 'lg:w-4 lg:h-4')} />
			{label && label}
		</button>
	)
}
