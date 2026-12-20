import { cn } from '@/shared/utils'

export const formInputClass = (hasError: boolean) =>
	cn(
		'w-full px-3 py-1.5 text-base bg-white border rounded-lg',
		'focus:outline-none focus:border-muted/50 transition-all',
		'md:py-2 md:text-sm',
		'placeholder:text-muted',
		'disabled:bg-wash/60 disabled:cursor-not-allowed',
		hasError ? 'border-red-400 focus:ring-red-200' : 'border-edge',
	)
