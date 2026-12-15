import { CalendarIcon } from '@/shared/icons'
import { cn } from '@/shared/utils'
import type { ChangeEvent, ComponentProps } from 'react'

type DateInputProps = Omit<ComponentProps<'input'>, 'type' | 'className'> & {
	wrapperClassName?: string
	className?: string
	inputClassName?: string
	value: string
	label?: string
	onChange: (e: ChangeEvent<HTMLInputElement>) => void
}

export const DateInput = ({
	wrapperClassName,
	className,
	inputClassName,
	onChange,
	value,
	label,
	...props
}: DateInputProps) => {
	return (
		<div className={cn('flex items-center gap-2', wrapperClassName)}>
			{label && <span className='text-sm font-medium text-muted'>{label}</span>}

			<div className={cn('relative', className)}>
				<input
					type='date'
					value={value}
					onChange={onChange}
					className={cn(
						'px-3 py-[6.5px] w-full relative text-base md:text-sm bg-white border border-edge rounded-lg focus:outline-none focus:border-muted/50 transition-all appearance-none cursor-pointer',
						'[&::-webkit-calendar-picker-indicator]:absolute',
						'[&::-webkit-calendar-picker-indicator]:inset-0',
						'[&::-webkit-calendar-picker-indicator]:w-full',
						'[&::-webkit-calendar-picker-indicator]:h-full',
						'[&::-webkit-calendar-picker-indicator]:opacity-0',
						'[&::-webkit-calendar-picker-indicator]:cursor-pointer',
						'[&::-webkit-calendar-picker-indicator]:z-10',
						inputClassName,
					)}
					{...props}
				/>

				<div className='absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none'>
					<CalendarIcon className='w-4 h-4' />
				</div>
			</div>
		</div>
	)
}
