import {
	AuditIcon,
	CarsIcon,
	ClientsIcon,
	DashboardIcon,
	DealsIcon,
	DocumentsIcon,
	InvestorsIcon,
	PaymentsIcon,
	UsersIcon,
} from '@/shared/icons'
import { ExpenseIcon } from '@/shared/icons/ExpenseIcon'
import { OverdueIcon } from '@/shared/icons/OverdueIcon'
import { routes } from '@/shared/routes'

interface NavItem {
	label: string
	path: string
	icon: React.ReactNode
}

export const MAIN_NAV_ITEMS: NavItem[] = [
	{ label: 'Дашборд', path: routes.dashboard, icon: <DashboardIcon /> },
	{ label: 'Клиенты', path: routes.clients.list, icon: <ClientsIcon /> },
	{ label: 'Инвесторы', path: routes.investors.list, icon: <InvestorsIcon /> },
	{ label: 'Машины', path: routes.cars.list, icon: <CarsIcon /> },
	{ label: 'Сделки', path: routes.deals.list, icon: <DealsIcon /> },
	{
		label: 'Просрочки',
		path: routes.overdue,
		icon: <OverdueIcon className='w-[18px] h-[18px]' />,
	},
	{ label: 'Платежи', path: routes.payments.list, icon: <PaymentsIcon /> },
	{
		label: 'Расходы',
		path: routes.expenses.list,
		icon: <ExpenseIcon className='w-[18px] h-[18px]' />,
	},
	{ label: 'Документы', path: routes.documents.list, icon: <DocumentsIcon /> },
	{ label: 'Журнал', path: routes.auditLogs.list, icon: <AuditIcon /> },
]

export const ADMIN_NAV_ITEMS: NavItem[] = [
	{ label: 'Сотрудники', path: routes.employees, icon: <UsersIcon /> },
]
