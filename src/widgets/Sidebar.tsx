import { NavLink } from 'react-router-dom'

import logoIcon from '@/assets/logo.svg'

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

import { routes } from '@/shared/routes'
import { cn } from '@/shared/utils'

interface SidebarProps {
	className?: string
}

interface NavItem {
	label: string
	path: string
	icon: React.ReactNode
}

const mainNavItems: NavItem[] = [
	{ label: 'Дашборд', path: routes.dashboard, icon: <DashboardIcon /> },
	{ label: 'Клиенты', path: routes.clients.list, icon: <ClientsIcon /> },
	{ label: 'Инвесторы', path: routes.investors.list, icon: <InvestorsIcon /> },
	{ label: 'Машины', path: routes.cars.list, icon: <CarsIcon /> },
	{ label: 'Сделки', path: routes.deals.list, icon: <DealsIcon /> },
	{ label: 'Платежи', path: routes.payments.list, icon: <PaymentsIcon /> },
	{ label: 'Документы', path: routes.documents.list, icon: <DocumentsIcon /> },
]

const adminNavItems: NavItem[] = [
	{ label: 'Сотрудники', path: routes.users, icon: <UsersIcon /> },
	{ label: 'Журнал аудита', path: routes.auditLogs, icon: <AuditIcon /> },
]

export const Sidebar = ({ className }: SidebarProps) => {
	return (
		<aside
			className={cn(
				'min-w-[206px] py-6 px-3 flex flex-col bg-white border border-edge',
				className,
			)}
		>
			<div className='mb-8 flex items-center gap-x-1'>
				<img src={logoIcon} alt='Logo' />
				<div className='text-[25px] font-bold'>Auto Leasing</div>
			</div>

			<div className='flex flex-col gap-y-1'>
				{mainNavItems.map((item) => (
					<NavLink
						key={item.path}
						to={item.path}
						className={({ isActive }) =>
							cn(
								'py-[10px] px-4 flex items-center gap-x-3 rounded-lg text-xl font-medium transition-colors duration-150',
								isActive ? 'bg-accent text-white' : 'text-muted hover:bg-wash',
							)
						}
					>
						{item.icon}
						<span>{item.label}</span>
					</NavLink>
				))}
			</div>

			<div className='mt-5 pt-2 flex flex-col gap-y-2 border-t border-edge'>
				<span className='text-[17px] text-muted'>Администрирование</span>

				<div className='flex flex-col gap-y-2'>
					{adminNavItems.map((item) => (
						<NavLink
							key={item.path}
							to={item.path}
							className={({ isActive }) =>
								cn(
									'py-[10px] px-4 flex items-center gap-x-3 rounded-lg text-xl font-medium transition-colors',
									isActive
										? 'bg-accent text-white'
										: 'text-muted hover:bg-wash',
								)
							}
						>
							{item.icon}
							<span>{item.label}</span>
						</NavLink>
					))}
				</div>
			</div>
		</aside>
	)
}
