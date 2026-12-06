import { Link } from 'react-router-dom'

import { Card } from '@/components/ui'
import type { CarClient } from '@/entities/car/types'
import { routes } from '@/shared/routes'

interface CarDetailsClientProps {
	client: CarClient
}

export const CarDetailsClient = ({ client }: CarDetailsClientProps) => {
	const fullName = [client.lastName, client.firstName, client.middleName]
		.filter(Boolean)
		.join(' ')

	return (
		<Card className='p-4 md:p-6'>
			<h2 className='text-lg font-semibold mb-4'>Владелец / Клиент</h2>
			<Link
				to={routes.clients.details(client.id)}
				className='flex items-center gap-3 p-3 rounded-lg border border-edge hover:bg-wash/50 transition-colors group'
			>
				<div className='w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent font-semibold shrink-0'>
					{client.firstName[0]}
					{client.lastName[0]}
				</div>
				<div>
					<div className='text-sm font-medium group-hover:text-accent transition-colors'>
						{fullName}
					</div>
					<div className='text-xs text-muted'>Перейти к карточке клиента →</div>
				</div>
			</Link>
		</Card>
	)
}
