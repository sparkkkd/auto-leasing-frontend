import { Button, Card } from '@/components/ui'
import { formatFullName, formatPhone } from '@/shared/utils'

import type { ClientDetails } from '@/entities/client/types'
import { ClientFormModal } from '@/features/clients/modal/ClientFormModal'
import { useState } from 'react'

interface ClientDetailsHeaderProps {
	client: ClientDetails
}

export const ClientDetailsHeader = ({ client }: ClientDetailsHeaderProps) => {
	const [isEditOpen, setIsEditOpen] = useState(false)

	return (
		<Card className='p-4 md:p-6'>
			<div className='flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4'>
				<div>
					<h1 className='text-2xl font-bold'>
						{formatFullName(
							client.lastName,
							client.firstName,
							client.middleName,
						)}
					</h1>
					<div className='mt-2 space-y-1'>
						<div className='text-sm text-muted'>
							<span className='font-medium'>Телефон:</span>{' '}
							{formatPhone(client.phone)}
						</div>
						{client.email && (
							<div className='text-sm text-muted'>
								<span className='font-medium'>Email:</span> {client.email}
							</div>
						)}
					</div>
				</div>

				<div className='flex gap-2'>
					<Button
						variant='outline'
						size='sm'
						onClick={() => setIsEditOpen(true)}
					>
						Редактировать
					</Button>
					<Button variant='danger' size='sm'>
						Удалить
					</Button>
				</div>
			</div>

			<ClientFormModal
				isOpen={isEditOpen}
				onClose={() => setIsEditOpen(false)}
				client={client}
			/>
		</Card>
	)
}
