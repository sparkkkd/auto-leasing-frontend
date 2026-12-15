import { useThemeStore, type Theme } from '@/store/themeStore'

export const useTheme = (): { theme: Theme; toggleTheme: () => void } => {
	const { theme, toggleTheme } = useThemeStore()
	return { theme, toggleTheme }
}
