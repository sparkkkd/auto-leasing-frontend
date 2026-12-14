import { useTheme } from '@/shared/hooks/useTheme'
import { DarkThemeIcon } from '@/shared/icons/DarkThemeIcon'
import { LightThemeIcon } from '@/shared/icons/LightThemeIcon'
import { cn } from '@/shared/utils'
import { motion } from 'framer-motion'

interface ThemeToggleProps {
	className?: string
}

export const ThemeToggle = ({ className }: ThemeToggleProps) => {
	const { theme, toggleTheme } = useTheme()

	return (
		<button
			onClick={toggleTheme}
			className={cn(
				'py-2 px-4 relative flex gap-x-5 rounded-lg border border-edge/50 bg-white hover:bg-wash transition-colors cursor-pointer',
				className,
			)}
			aria-label='Переключить тему'
		>
			<motion.div
				className='absolute top-1/2 -translate-y-1/2 w-8 h-7 rounded-lg bg-[#dfe1dc] dark:bg-edge'
				animate={{
					x: theme === 'light' ? -6.5 : 34,
				}}
				transition={{ duration: 0.2 }}
			/>

			<div className={cn('z-10')}>
				<LightThemeIcon />
			</div>
			<div className='z-10'>
				<DarkThemeIcon />
			</div>
		</button>
	)
}
