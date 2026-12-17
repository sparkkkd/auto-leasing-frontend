import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type Theme = 'light' | 'dark'

interface ThemeState {
	theme: Theme
	setTheme: (theme: Theme) => void
	toggleTheme: () => void
}

export const useThemeStore = create<ThemeState>()(
	persist(
		(set, get) => ({
			theme: document.documentElement.classList.contains('dark')
				? 'dark'
				: 'light',

			setTheme: (theme) => {
				const root = document.documentElement
				root.classList.remove('light', 'dark')
				root.classList.add(theme)

				document.body.classList.add('theme-transitioning')

				setTimeout(() => {
					document.body.classList.remove('theme-transitioning')
				}, 200)

				const meta = document.querySelector('meta[name="theme-color"]')
				if (meta) {
					meta.setAttribute('content', theme === 'dark' ? '#1C1C1C' : '#FFFFFF')
				}

				localStorage.setItem('theme', theme)

				set({ theme })
			},

			toggleTheme: () => {
				const current = get().theme
				get().setTheme(current === 'dark' ? 'light' : 'dark')
			},
		}),
		{
			name: 'theme-storage',
			partialize: (state) => ({ theme: state.theme }),
		},
	),
)
