import { cn } from '@/shared/utils'

interface FormFieldProps {
	label: string
	required?: boolean
	hint?: string
	error?: string
	children: React.ReactNode
	className?: string
	hintClassName?: string
}

export const FormField = ({
	label,
	required,
	hint,
	error,
	children,
	className,
	hintClassName,
}: FormFieldProps) => (
	<div className={cn('space-y-1', className)}>
		<label className='block text-sm font-medium'>
			{label}
			{required && <span className='text-red-600 ml-0.5'>*</span>}
		</label>
		{children}
		{hint && !error && (
			<p className={cn('text-xs text-muted', hintClassName)}>{hint}</p>
		)}
		{error && <p className='text-xs text-red-600'>{error}</p>}
	</div>
)
