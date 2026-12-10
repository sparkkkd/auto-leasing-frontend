import { Badge, Button, Card } from '@/components/ui'
import { formatDate } from '@/shared/utils'

import { DEAL_STATUS_MAP } from '@/entities/deal'
import type { DealDetails } from '@/entities/deal/types'
import { DealFormModal } from '@/features/deals/modal/DealFormModal'
import { useState } from 'react'

interface DealDetailsHeaderProps {
	deal: DealDetails
}

export const DealDetailsHeader = ({ deal }: DealDetailsHeaderProps) => {
	const [isEditOpen, setIsEditOpen] = useState(false)

	return (
		<Card className='p-4 md:p-6'>
			<div className='flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4'>
				<div>
					<div className='flex items-center gap-3 flex-wrap'>
						<h1 className='text-2xl font-bold'>{deal.contractNumber}</h1>
						<Badge variant={DEAL_STATUS_MAP[deal.status]?.variant || 'default'}>
							{DEAL_STATUS_MAP[deal.status]?.label || deal.status}
						</Badge>
					</div>
					<div className='mt-2 text-sm text-muted'>
						Срок: {formatDate(deal.startDate)} — {formatDate(deal.endDate)} (
						{deal.term} мес.) &nbsp;·&nbsp; Создан: {formatDate(deal.createdAt)}
					</div>
				</div>
				<div className='flex gap-2 shrink-0'>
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

			<DealFormModal
				isOpen={isEditOpen}
				onClose={() => setIsEditOpen(false)}
				deal={deal}
			/>
		</Card>
	)
}
