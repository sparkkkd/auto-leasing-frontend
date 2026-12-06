import { Card } from '@/components/ui'
import { INVESTOR_TYPE_MAP } from '@/entities/investor'
import type { InvestorDetails } from '@/entities/investor/types'

interface InvestorDetailsInfoProps {
	investor: InvestorDetails
}

export const InvestorDetailsInfo = ({ investor }: InvestorDetailsInfoProps) => {
	return (
		<Card className='p-4 md:p-6'>
			<h2 className='text-lg font-semibold text-ink mb-4'>
				Основная информация
			</h2>
			<div className='space-y-4'>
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
						<div className='text-sm text-ink whitespace-pre-wrap'>
							{investor.bankDetails}
						</div>
					</div>
				)}

				{investor.comments && (
					<div>
						<div className='text-xs font-medium text-muted uppercase tracking-wider mb-1'>
							Комментарии
						</div>
						<div className='text-sm text-ink'>{investor.comments}</div>
					</div>
				)}

				{investor.notes.length > 0 && (
					<div>
						<div className='text-xs font-medium text-muted uppercase tracking-wider mb-2'>
							Заметки
						</div>
						<ul className='space-y-2'>
							{investor.notes.map((note, index) => (
								<li
									key={index}
									className='text-sm text-ink bg-wash/50 p-2 rounded'
								>
									{note}
								</li>
							))}
						</ul>
					</div>
				)}
			</div>
		</Card>
	)
}
