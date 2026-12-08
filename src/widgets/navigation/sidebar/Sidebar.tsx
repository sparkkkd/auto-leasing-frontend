import { Link, NavLink } from 'react-router-dom'

import logoIcon from '@/assets/logo.svg'

import { routes } from '@/shared/routes'
import { cn } from '@/shared/utils'
import { ADMIN_NAV_ITEMS, MAIN_NAV_ITEMS } from '@/widgets/navigation/constants'

interface SidebarProps {
	className?: string
}

export const Sidebar = ({ className }: SidebarProps) => {
	return (
		<aside
			className={cn(
				'min-w-[206px] min-h-screen py-6 px-3 flex flex-col bg-white border border-edge',
				className,
			)}
		>
			<Link to={routes.dashboard} className='mb-4 flex items-center gap-x-1'>
				<img src={logoIcon} alt='Logo' />
				<div className='text-[25px] font-bold'>Auto Leasing</div>
			</Link>

			<div className='flex flex-col gap-y-1'>
				{MAIN_NAV_ITEMS.map((item) => (
					<NavLink
						key={item.path}
						to={item.path}
						className={({ isActive }) =>
							cn(
								'py-1.5 px-4 flex items-center gap-x-3 rounded-lg text-lg font-medium transition-colors duration-150',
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
					{ADMIN_NAV_ITEMS.map((item) => (
						<NavLink
							key={item.path}
							to={item.path}
							className={({ isActive }) =>
								cn(
									'py-1.5 px-4 flex items-center gap-x-3 rounded-lg text-lg font-medium transition-colors',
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
