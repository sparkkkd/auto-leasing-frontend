import { Link, NavLink } from 'react-router-dom'

import logoIcon from '@/assets/logo.svg'

import { Button } from '@/components/ui'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { useLogout } from '@/entities/user'
import { useCan } from '@/shared/hooks/useCan'
import { LogoutIcon } from '@/shared/icons/LogoutIcon'
import { routes } from '@/shared/routes'
import { cn } from '@/shared/utils'
import { ADMIN_NAV_ITEMS, MAIN_NAV_ITEMS } from '@/widgets/navigation/constants'

interface SidebarProps {
	className?: string
}

export const Sidebar = ({ className }: SidebarProps) => {
	const { can } = useCan()
	const isAdmin = can(['ADMIN'])

	const { mutate: logout } = useLogout()

	return (
		<aside
			className={cn(
				'min-w-[206px] h-screen py-6 px-3 flex flex-col bg-white border border-edge overflow-y-auto transition-colors duration-200',
				className,
			)}
		>
			<Link to={routes.dashboard} className='mb-4 flex items-center gap-x-1'>
				<img src={logoIcon} alt='Logo' />
				<div className='text-[25px] font-bold'>Auto Leasing</div>
			</Link>

			<div className='flex flex-col gap-y-0.5'>
				{MAIN_NAV_ITEMS.map((item) => (
					<NavLink
						key={item.path}
						to={item.path}
						className={({ isActive }) =>
							cn(
								'py-1.5 px-2 flex items-center gap-x-3 rounded-lg text-base font-medium transition-colors duration-150',
								isActive
									? 'bg-accent text-white dark:text-[#fff]'
									: 'text-muted hover:bg-wash',
							)
						}
					>
						{item.icon}
						<span>{item.label}</span>
					</NavLink>
				))}
			</div>

			{isAdmin && (
				<div className='mt-2 pt-1 flex flex-col gap-y-2 border-t border-edge'>
					<span className='text-[17px] text-muted'>Администрирование</span>

					<div className='flex flex-col gap-y-2'>
						{ADMIN_NAV_ITEMS.map((item) => (
							<NavLink
								key={item.path}
								to={item.path}
								className={({ isActive }) =>
									cn(
										'py-1.5 px-2 flex items-center gap-x-3 rounded-lg text-base font-medium transition-colors',
										isActive
											? 'bg-accent text-white dark:text-[#fff]'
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
			)}

			<div className='mt-auto pt-4 flex flex-col gap-y-4'>
				<ThemeToggle className='mt-4 w-fit' />

				<Button
					variant='ghost'
					className='p-0 flex items-center justify-start gap-x-1 text-red text-sm hover:text-red-800 hover:scale-none'
					onClick={() => logout()}
				>
					<LogoutIcon />
					<span>Выйти из системы</span>
				</Button>
			</div>
		</aside>
	)
}
