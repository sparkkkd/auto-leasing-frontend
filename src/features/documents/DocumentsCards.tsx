import { getFileIcon } from '@/entities/document'
import { DOCUMENT_TYPE_MAP } from '@/shared/constants'
import { routes } from '@/shared/routes'
import { cn, formatDate, formatFileSize, formatFullName } from '@/shared/utils'

import { Badge, BaseSkeleton, Card } from '@/components/ui'

import type { DocumentListItem } from '@/entities/document/types'

interface DocumentsCardsProps {
	className?: string
	documents: DocumentListItem[]
	isLoading: boolean
	isFetching: boolean
	onClick: (id: string) => void
}

export const DocumentsCards = ({
	className,
	documents,
	isLoading,
	isFetching,
	onClick,
}: DocumentsCardsProps) => {
	if (!isLoading && documents.length === 0) {
		return (
			<div className='p-8 text-center text-muted md:hidden'>
				Документы не найдены
			</div>
		)
	}

	return (
		<div className={cn('md:hidden flex flex-col gap-y-4', className)}>
			{isLoading
				? Array.from({ length: 5 }).map((_, i) => (
						<div key={i} className='p-4 space-y-3'>
							<BaseSkeleton className='w-3/4 h-5' />
							<BaseSkeleton className='w-1/2 h-4' />
							<div className='flex gap-2'>
								<BaseSkeleton className='w-16 h-5' />
								<BaseSkeleton className='w-20 h-5' />
							</div>
						</div>
					))
				: documents.map((doc) => (
						<DocumentCard
							key={doc.id}
							doc={doc}
							onClick={onClick}
							isFetching={isFetching}
						/>
					))}
		</div>
	)
}

interface DocumentCardProps {
	doc: DocumentListItem
	onClick: (id: string) => void
	isFetching: boolean
}

const DocumentCard = ({ doc, onClick, isFetching }: DocumentCardProps) => {
	const typeConfig = DOCUMENT_TYPE_MAP[doc.type || 'OTHER']
	const linkedEntity = doc.car
		? `${doc.car.make} ${doc.car.model} ${doc.car.licensePlate || ''}`
		: doc.deal
			? doc.deal.contractNumber
			: doc.payment
				? `Платеж ${doc.payment.deal.contractNumber}`
				: doc.client
					? formatFullName(
							doc.client.lastName,
							doc.client.firstName,
							doc.client.middleName,
						)
					: doc.investor
						? doc.investor.name
						: '—'

	return (
		<Card
			key={doc.id}
			className={cn(
				'p-4 hover:bg-wash/50 active:bg-wash transition-colors cursor-pointer',
				isFetching && 'opacity-50 pointer-events-none',
			)}
			onClick={() => onClick(routes.documents.details(doc.id))}
		>
			<div className='flex items-start gap-3 mb-3'>
				<span className='text-2xl shrink-0'>{getFileIcon(doc.mimeType)}</span>
				<div className='flex-1 min-w-0'>
					<div className='text-sm font-medium truncate'>{doc.originalName}</div>
					<div className='text-xs text-muted mt-0.5'>
						{formatFileSize(doc.size)} · {formatDate(doc.createdAt)}
					</div>
				</div>
			</div>

			<div className='flex items-center gap-2 flex-wrap'>
				{typeConfig && (
					<Badge variant={typeConfig.variant} className='text-[10px]'>
						{typeConfig.label}
					</Badge>
				)}
				<span className='text-xs text-muted'>Привязан к: {linkedEntity}</span>
			</div>

			{doc.comments && (
				<div className='text-xs text-muted mt-2 truncate'>{doc.comments}</div>
			)}
		</Card>
	)
}
