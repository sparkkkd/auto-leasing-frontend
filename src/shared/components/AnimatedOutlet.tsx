import { AnimatePresence, motion, type Variants } from 'framer-motion'
import { cloneElement } from 'react'
import { useLocation, useOutlet } from 'react-router-dom'

const pageVariants: Variants = {
	initial: {
		opacity: 0,
		y: 20,
	},
	animate: {
		opacity: 1,
		y: 0,
		transition: {
			duration: 0.3,
			ease: [0.22, 1, 0.36, 1],
		},
	},
	exit: {
		opacity: 0,
		y: -20,
		transition: {
			duration: 0.3,
			ease: 'easeIn',
		},
	},
}

export function AnimatedOutlet() {
	const location = useLocation()
	const outlet = useOutlet()

	return (
		<AnimatePresence mode='wait' initial={false}>
			{outlet && (
				<motion.div
					key={location.pathname}
					variants={pageVariants}
					initial='initial'
					animate='animate'
					exit='exit'
				>
					{cloneElement(outlet, { key: location.pathname })}
				</motion.div>
			)}
		</AnimatePresence>
	)
}
