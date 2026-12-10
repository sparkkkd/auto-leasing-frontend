interface FormFieldProps {
	label: string
	required?: boolean
	hint?: string
	error?: string
	children: React.ReactNode
}

export const FormField = ({
	label,
	required,
	hint,
	error,
	children,
}: FormFieldProps) => (
	<div className='space-y-1'>
		<label className='block text-sm font-medium'>
			{label}
			{required && <span className='text-red-600 ml-0.5'>*</span>}
		</label>
		{children}
		{hint && !error && <p className='text-xs text-muted'>{hint}</p>}
		{error && <p className='text-xs text-red-600'>{error}</p>}
	</div>
)
