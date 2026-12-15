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
		icon: <DashboardIcon className='w-5.5 h-5.5' />,
		end: true,
	},
	{
		to: routes.deals.list,
		label: 'Сделки',
		icon: <DealsIcon className='w-5.5 h-5.5' />,
	},
	{
		to: routes.cars.list,
		label: 'Машины',
		icon: <CarsIcon className='w-5.5 h-5.5' />,
	},
	{
		to: routes.clients.list,
		label: 'Клиенты',
		icon: <ClientsIcon className='w-5.5 h-5.5' />,
	},
	{
		to: routes.payments.list,
		label: 'Платежи',
		icon: <PaymentsIcon className='w-5.5 h-5.5' />,
	},
]
