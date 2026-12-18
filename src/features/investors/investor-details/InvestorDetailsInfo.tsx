import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'

import { INVESTOR_TYPE_MAP } from '@/entities/investor'
import { cn, formatDate, formatPassportInput } from '@/shared/utils'

import { Button, Card } from '@/components/ui'
import { Sensetive } from '@/components/ui/Sensetive'
import { HideIcon, ShowIcon } from '@/shared/icons'

import type { InvestorDetails } from '@/entities/investor/types'

interface InvestorDetailsInfoProps {
	investor: InvestorDetails
}

export const InvestorDetailsInfo = ({ investor }: InvestorDetailsInfoProps) => {
	const [isShow, setIsShow] = useState(false)

	return (
		<Card className='p-4 md:p-6'>
			<div
				className={cn(
					'grid grid-cols-1 gap-y-4 gap-x-6',
					'sm:grid-cols-2 sm:gap-y-0',
				)}
			>
				<div
					className={cn(
						'pb-2 flex flex-col gap-y-2 border-b border-edge/50',
						'sm:pb-0 sm:border-none',
					)}
				>
					<h2 className='mb-0 text-lg font-semibold sm:mb-4'>
						Основная информация
					</h2>
					<div>
						<div className='text-xs font-medium text-muted uppercase tracking-wider mb-1'>
							Тип
						</div>
						<div className='text-sm'>
							{INVESTOR_TYPE_MAP[investor.type].label}
						</div>
					</div>

					{investor.contactPerson && (
						<div>
							<div className='text-xs font-medium text-muted uppercase tracking-wider mb-1'>
								Контактное лицо
							</div>
							<div className='text-sm'>{investor.contactPerson}</div>
						</div>
					)}

					{investor.bankDetails && (
						<div>
							<div className='text-xs font-medium text-muted uppercase tracking-wider mb-1'>
								Реквизиты
							</div>
							<div className='text-sm whitespace-pre-wrap'>
								{investor.bankDetails}
							</div>
						</div>
					)}
				</div>
				<div className='flex flex-col gap-y-2'>
					<div className='flex items-start gap-x-4'>
						<h2 className='mb-0 text-lg font-semibold sm:mb-4'>
							Паспортные данные
						</h2>
						<Button
							onClick={() => setIsShow((prev) => !prev)}
							size='sm'
							variant='outline'
							className='p-2 h-fit rounded-full'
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
					<div
						className={cn(
							'grid grid-cols-2 gap-y-2',
							'sm:grid-cols-1',
							'max-[480px]:grid-cols-1',
						)}
					>
						<div className='flex flex-col gap-y-1'>
							<span className='text-xs font-medium text-muted uppercase tracking-wider'>
								Дата рождения
							</span>
							<span className='text-sm whitespace-pre-wrap'>
								<Sensetive isShow={isShow}>
									{formatDate(investor.birthDate)}
								</Sensetive>
							</span>
						</div>
						<div className='flex flex-col gap-y-1'>
							<span className='text-xs font-medium text-muted uppercase tracking-wider'>
								Адрес
							</span>
							<span className='text-sm whitespace-pre-wrap'>
								<Sensetive isShow={isShow}>{investor.address}</Sensetive>
							</span>
						</div>
						<div className='flex flex-col gap-y-1'>
							<span className='text-xs font-medium text-muted uppercase tracking-wider'>
								Серия, номер паспорта
							</span>
							<span className='text-sm whitespace-pre-wrap'>
								<Sensetive isShow={isShow}>
									{formatPassportInput(investor.passportData)}
								</Sensetive>
							</span>
						</div>
						<div className='flex flex-col gap-y-1'>
							<span className='text-xs font-medium text-muted uppercase tracking-wider'>
								Код подразделения
							</span>
							<span className='text-sm whitespace-pre-wrap'>
								<Sensetive isShow={isShow}>{investor.passportCode}</Sensetive>
							</span>
						</div>
						<div className='flex flex-col gap-y-1'>
							<span className='text-xs font-medium text-muted uppercase tracking-wider'>
								Дата выдачи
							</span>
							<span className='text-sm whitespace-pre-wrap'>
								<Sensetive isShow={isShow}>
									{formatDate(investor.passportIssueDate)}
								</Sensetive>
							</span>
						</div>
						<div className='flex flex-col gap-y-1'>
							<span className='text-xs font-medium text-muted uppercase tracking-wider'>
								Кем выдан
							</span>
							<span className='text-sm whitespace-pre-wrap'>
								<Sensetive isShow={isShow}>{investor.passportIssuer}</Sensetive>
							</span>
						</div>
					</div>
				</div>

				<div
					className={cn(
						'pt-2 flex flex-col gap-y-4 col-span-1 border-t border-edge/50',
						'sm:mt-4 sm:col-span-2',
					)}
				>
					{investor.comments && (
						<div className='mt-auto'>
							<div className='text-xs font-medium text-muted uppercase tracking-wider mb-1'>
								Комментарии
							</div>
							<div className='text-sm'>{investor.comments}</div>
						</div>
					)}

					{investor.notes.length > 0 && (
						<div>
							<div className='text-xs font-medium text-muted uppercase tracking-wider mb-2'>
								Заметки
							</div>
							<ul className='space-y-2'>
								{investor.notes.map((note, index) => (
									<li key={index} className='text-sm bg-wash/50 p-2 rounded'>
										<span className='text-muted'>{index + 1}.</span> {note}
									</li>
								))}
							</ul>
						</div>
					)}
				</div>
			</div>
		</Card>
	)
}
