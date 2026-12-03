import {
	CarsIcon,
	ClientsIcon,
	DashboardIcon,
	DealsIcon,
	PaymentsIcon,
} from '@/shared/icons'
import { routes } from '@/shared/routes'

export interface BottomNavItem {
	to: string
	label: string
	icon: React.ReactNode
	end?: boolean
}

export const bottomNavItems: BottomNavItem[] = [
	{
		to: routes.dashboard,
		label: 'Дашборд',
		icon: <DashboardIcon />,
		end: true,
	},
	{ to: routes.deals.list, label: 'Сделки', icon: <DealsIcon /> },
	{ to: routes.cars.list, label: 'Машины', icon: <CarsIcon /> },
	{
		to: routes.clients.list,
		label: 'Клиенты',
		icon: <ClientsIcon />,
	},
	{
		to: routes.payments.list,
		label: 'Платежи',
		icon: <PaymentsIcon size='30' />,
	},
]
