import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'

import { Button, Card } from '@/components/ui'
import { Sensetive } from '@/components/ui/Sensetive'
import { HideIcon, ShowIcon } from '@/shared/icons'

import type { ClientDetails } from '@/entities/client/types'

interface ClientDetailsInfoProps {
	client: ClientDetails
}

export const ClientDetailsInfo = ({ client }: ClientDetailsInfoProps) => {
	const [isShow, setIsShow] = useState(false)

	return (
		<Card className='p-4 md:p-6'>
			<h2 className='text-lg font-semibold mb-2 md:mb-4'>
				Основная информация
			</h2>

			<div className='space-y-4'>
				<div>
					<div className='flex items-center gap-x-2 mb-1'>
						<h2 className='text-xs font-medium text-muted uppercase tracking-wider'>
							Паспортные данные
						</h2>
						<Button
							className='p-2 h-fit rounded-full'
							size='sm'
							variant='outline'
							onClick={() => setIsShow((prev) => !prev)}
						>
							<AnimatePresence mode='wait'>
								<motion.div
									key={isShow ? 'show' : 'hide'}
									initial={{ scale: 0.3, rotate: -45 }}
									animate={{ scale: 1, rotate: 0 }}
									exit={{ scale: 0.3, rotate: 45 }}
									transition={{ duration: 0.2, ease: 'easeInOut' }}
									className='flex items-center justify-center'
								>
									{isShow ? (
										<ShowIcon className='w-3.5 h-3.5' />
									) : (
										<HideIcon className='w-3.5 h-3.5' />
									)}
								</motion.div>
							</AnimatePresence>
						</Button>
					</div>
					<div className='text-sm'>
						<Sensetive isShow={isShow}>{client.passportData}</Sensetive>
					</div>
				</div>

				<div>
					<div className='text-xs font-medium text-muted uppercase tracking-wider mb-1'>
						Адрес
					</div>
					<div className='text-sm'>
						<Sensetive isShow={isShow}>{client.address}</Sensetive>
					</div>
				</div>

				{client.comments && (
					<div>
						<div className='text-xs font-medium text-muted uppercase tracking-wider mb-1'>
							Комментарий
						</div>
						<div className='text-sm'>{client.comments}</div>
					</div>
				)}

				{client.notes.length > 0 && (
					<div>
						<div className='text-xs font-medium text-muted uppercase tracking-wider mb-2'>
							Заметки
						</div>
						<ul className='space-y-2'>
							{client.notes.map((note, index) => (
								<li key={index} className='text-sm bg-wash/50 p-2 rounded'>
									<span className='text-muted'>{index + 1}.</span> {note}
								</li>
							))}
						</ul>
					</div>
				)}
			</div>
		</Card>
	)
}
