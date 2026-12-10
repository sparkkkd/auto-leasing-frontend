import {
	useBreadcrumbsStore,
	type BreadcrumbItem,
} from '@/store/breadcrumbsStore'
import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

const ROUTE_NAMES: Record<string, string> = {
	'/dashboard': 'Дашборд',
	'/clients': 'Клиенты',
	'/investors': 'Инвесторы',
	'/cars': 'Автомобили',
	'/deals': 'Сделки',
	'/payments': 'Платежи',
	'/expenses': 'Расходы',
	'/documents': 'Документы',
	'/employees': 'Сотрудники',
	'/audit-logs': 'Журнал',
}

const isArrayEqual = (
	a: string[] | undefined,
	b: string[] | undefined,
): boolean => {
	if (!a && !b) return true
	if (!a || !b) return false
	if (a.length !== b.length) return false
	return a.every((val, idx) => val === b[idx])
}

export const useBreadcrumbs = (customChain?: string[]) => {
	const location = useLocation()
	const { setBreadcrumbs } = useBreadcrumbsStore()

	const prevCustomChainRef = useRef<string[] | undefined>(undefined)

	useEffect(() => {
		const hasChainChanged = !isArrayEqual(
			prevCustomChainRef.current,
			customChain,
		)

		if (hasChainChanged) {
			prevCustomChainRef.current = customChain
		}

		if (customChain && customChain.length > 0 && hasChainChanged) {
			const items: BreadcrumbItem[] = customChain.map((label, index) => {
				const isLast = index === customChain.length - 1

				if (isLast) {
					return { label, path: null }
				}

				if (index === 0 && label === 'Рабочее пространство') {
					return { label, path: '/dashboard' }
				}

				const path =
					Object.entries(ROUTE_NAMES).find(([, name]) => name === label)?.[0] ||
					null

				return { label, path }
			})

			setBreadcrumbs(items)
		} else if (!customChain) {
			const pathSegments = location.pathname.split('/').filter(Boolean)

			if (pathSegments.length > 1) {
				return
			}

			if (pathSegments.length === 0) {
				setBreadcrumbs([{ label: 'Дашборд', path: null }])
				return
			}

			const basePath = '/' + pathSegments[0]
			const pageName = ROUTE_NAMES[basePath] || 'Страница'

			setBreadcrumbs([
				{ label: 'Рабочее пространство', path: '/dashboard' },
				{ label: pageName, path: null },
			])
		}
	}, [location.pathname, customChain, setBreadcrumbs])
}
