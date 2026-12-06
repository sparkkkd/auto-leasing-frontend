import { Card } from '@/components/ui'
import type { ClientDetails } from '@/entities/client/types'

interface ClientDetailsInfoProps {
	client: ClientDetails
}

export const ClientDetailsInfo = ({ client }: ClientDetailsInfoProps) => {
	return (
		<Card className='p-4 md:p-6'>
			<h2 className='text-lg font-semibold mb-2 md:mb-4'>
				Основная информация
			</h2>

			<div className='space-y-4'>
				<div>
					<div className='text-xs font-medium text-muted uppercase tracking-wider mb-1'>
						Паспортные данные
					</div>
					<div className='text-sm text-ink'>{client.passportData}</div>
				</div>

				<div>
					<div className='text-xs font-medium text-muted uppercase tracking-wider mb-1'>
						Адрес
					</div>
					<div className='text-sm text-ink'>{client.address}</div>
				</div>

				{client.comments && (
					<div>
						<div className='text-xs font-medium text-muted uppercase tracking-wider mb-1'>
							Комментарий
						</div>
						<div className='text-sm text-ink'>{client.comments}</div>
					</div>
				)}

				{client.notes.length > 0 && (
					<div>
						<div className='text-xs font-medium text-muted uppercase tracking-wider mb-2'>
							Заметки
						</div>
						<ul className='space-y-2'>
							{client.notes.map((note, index) => (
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
