import { AnimatePresence, motion } from 'framer-motion'
import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { useLocation, useNavigate } from 'react-router-dom'

import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { useLogout, USER_ROLE_MAP, type UserRole } from '@/entities/user'
import { useCan } from '@/shared/hooks/useCan'
import { CrossIcon } from '@/shared/icons'
import { LogoutIcon } from '@/shared/icons/LogoutIcon'
import { cn } from '@/shared/utils'
import { ADMIN_NAV_ITEMS, MAIN_NAV_ITEMS } from '@/widgets/navigation/constants'
import { LiquidGlass } from 'liquid-glass-react'

interface MobileMenuProps {
	isOpen: boolean
	onClose: () => void
	userName: string
	userRole: UserRole
}

export const MobileMenu = ({
	isOpen,
	onClose,
	userName,
	userRole,
}: MobileMenuProps) => {
	const navigate = useNavigate()
	const location = useLocation()
	const logoutMutation = useLogout()

	const { can } = useCan()
	const isAdmin = can(['ADMIN'])

	useEffect(() => {
		if (isOpen) {
			document.body.style.overflow = 'hidden'
		} else {
			document.body.style.overflow = ''
		}

		return () => {
			document.body.style.overflow = ''
		}
	}, [isOpen])

	const handleNavigate = (path: string) => {
		navigate(path)
		onClose()
	}

	const handleLogout = () => {
		onClose()
		logoutMutation.mutate()
	}

	return createPortal(
		<AnimatePresence>
			{isOpen && (
				<>
					<motion.button
						className='fixed right-2 z-[51] rounded-full text-white dark:text-[#fff]'
						onClick={onClose}
						initial={{ x: '50%', y: '8px', rotateZ: 60, opacity: 0 }}
						animate={{ x: '0%', y: '8px', rotateZ: 0, opacity: 1 }}
						exit={{ x: '50%', y: '8px', rotateZ: 60, opacity: 0 }}
						transition={{
							duration: 0.3,
						}}
						style={{ top: 'calc(0.5rem + env(safe-area-inset-top))' }}
					>
						<LiquidGlass
							className='p-2'
							mode='polar'
							blurAmount={10}
							glassTintColor='#1c1c1c'
							glassTintOpacity={0.02}
							aberrationIntensity={1}
							boxShadow='none'
						>
							<CrossIcon className='w-6 h-6' />
						</LiquidGlass>
					</motion.button>

					<motion.div
						className='fixed inset-0 bg-black/50 z-50 lg:hidden backdrop-blur-sm'
						onClick={onClose}
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
					/>

					<motion.div
						className={cn(
							'fixed top-0 left-0 bottom-0 w-[280px] flex flex-col h-full bg-white z-50 shadow-2xl overflow-y-auto lg:hidden',
						)}
						initial={{
							x: '-100%',
							opacity: 0,
							filter: 'blur(10px)',
						}}
						animate={{
							x: '0%',
							opacity: 1,
							filter: 'blur(0px)',
						}}
						exit={{
							x: '-100%',
							opacity: 0,
							filter: 'blur(10px)',
							transition: {
								duration: 0.3,
							},
						}}
						transition={{
							duration: 0.3,
						}}
						style={{ paddingTop: `calc(env(safe-area-inset-top) - 0px)` }}
					>
						<div className='p-2 pt-6 border-b border-edge'>
							<div className='flex items-center gap-x-3'>
								<div className='w-10 h-10 rounded-full bg-accent flex items-center justify-center font-bold text-lg text-wash'>
									<span className='translate-y-[-1.5px]'>
										{userName.charAt(0).toUpperCase()}
									</span>
								</div>
								<div>
									<div className='text-sm font-semibold'>{userName}</div>
									<div className='text-xs text-muted capitalize'>
										{USER_ROLE_MAP[userRole].label}
									</div>
								</div>
							</div>
						</div>

						<nav className='p-2 space-y-1'>
							{MAIN_NAV_ITEMS.map((item) => (
								<MobileMenuItem
									key={item.path}
									label={item.label}
									icon={item.icon}
									isActive={location.pathname.startsWith(item.path)}
									onClick={() => handleNavigate(item.path)}
								/>
							))}

							{isAdmin && (
								<div className='pt-2 border-t border-edge/50'>
									<span>Администрирование</span>
									{ADMIN_NAV_ITEMS.map((item) => (
										<MobileMenuItem
											key={item.path}
											label={item.label}
											icon={item.icon}
											isActive={location.pathname.startsWith(item.path)}
											onClick={() => handleNavigate(item.path)}
										/>
									))}
								</div>
							)}
						</nav>

						<div className='mt-auto pb-10 pl-2 flex flex-col gap-y-2'>
							<ThemeToggle className='w-fit' />

							<button
								onClick={() => handleLogout()}
								className='w-full flex items-center gap-x-3 px-3 py-2.5 rounded-lg text-red hover:bg-red-bg transition-colors text-sm font-medium'
							>
								<LogoutIcon className='w-5 h-5' />
								<span>Выйти из системы</span>
							</button>
						</div>
					</motion.div>
				</>
			)}
		</AnimatePresence>,
		document.body,
	)
}

const MobileMenuItem = ({
	label,
	isActive,
	onClick,
	icon,
}: {
	label: string
	isActive: boolean
	onClick: () => void
	icon: React.ReactNode
}) => (
	<button
		onClick={onClick}
		className={cn(
			'w-full flex items-center gap-x-1.5 px-2 py-2.5 rounded-lg transition-colors text-sm font-medium',
			isActive
				? 'bg-accent text-white dark:text-[#fff]'
				: 'text-ink hover:bg-wash',
		)}
	>
		{icon}
		<span>{label}</span>
	</button>
)
