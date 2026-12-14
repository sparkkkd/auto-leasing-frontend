import { cn } from '@/shared/utils'

export const formInputClass = (hasError: boolean) =>
	cn(
		'w-full px-3 py-2 text-base md:text-sm bg-white border rounded-lg',
		'focus:outline-none focus:border-muted/50 transition-all',
		'placeholder:text-muted',
		'disabled:bg-wash/60 disabled:cursor-not-allowed',
		hasError ? 'border-red-400 focus:ring-red-200' : 'border-edge',
	)
