import { Badge, Card } from '@/components/ui'
import { formatDate, formatFileSize } from '@/shared/utils'

import type { DealDetails } from '@/entities/deal/types'

interface DealDetailsContractScansProps {
	deal: DealDetails
}

export const DealDetailsContractScans = ({
	deal,
}: DealDetailsContractScansProps) => {
	const hasScans = deal.contractScan || deal.investorContractScan

	if (!hasScans) return null

	return (
		<Card padding='none'>
			<div className='p-4 border-b border-edge'>
				<h2 className='text-lg font-semibold'>Сканы договоров</h2>
			</div>

			<div className='divide-y divide-edge'>
				{deal.contractScan && (
					<div className='p-4 flex items-center gap-4'>
						<div className='text-2xl'>📄</div>
						<div className='flex-1 min-w-0'>
							<div className='flex items-center gap-2'>
								<span className='text-sm font-medium'>
									{deal.contractScan.originalName}
								</span>
								<Badge variant='info' className='text-[10px]'>
									Договор с клиентом
								</Badge>
							</div>
							<div className='text-xs text-muted mt-0.5'>
								{formatFileSize(deal.contractScan.size)} · загружен{' '}
								{formatDate(deal.contractScan.createdAt)}
							</div>
						</div>
						<a
							href={`/api/documents/${deal.contractScan.id}/download`}
							download={deal.contractScan.originalName}
							className='px-3 py-1.5 text-xs font-medium text-accent border border-accent/30 rounded-lg hover:bg-accent/10 transition-colors'
						>
							Скачать
						</a>
					</div>
				)}

				{deal.investorContractScan && (
					<div className='p-4 flex items-center gap-4'>
						<div className='text-2xl'>📄</div>
						<div className='flex-1 min-w-0'>
							<div className='flex items-center gap-2'>
								<span className='text-sm font-medium'>
									{deal.investorContractScan.originalName}
								</span>
								<Badge variant='info' className='text-[10px]'>
									Договор с инвестором
								</Badge>
							</div>
							<div className='text-xs text-muted mt-0.5'>
								{formatFileSize(deal.investorContractScan.size)} · загружен{' '}
								{formatDate(deal.investorContractScan.createdAt)}
							</div>
						</div>
						<a
							href={`/api/documents/${deal.investorContractScan.id}/download`}
							download={deal.investorContractScan.originalName}
							className='px-3 py-1.5 text-xs font-medium text-accent border border-accent/30 rounded-lg hover:bg-accent/10 transition-colors'
						>
							Скачать
						</a>
					</div>
				)}
			</div>
		</Card>
	)
}
