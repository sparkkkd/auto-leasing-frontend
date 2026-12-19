import { BaseSkeleton } from '@/components/ui'
import { getFileIcon } from '@/entities/document'
import { DOCUMENT_TYPE_MAP } from '@/shared/constants'
import { routes } from '@/shared/routes'
import { cn, formatDate, formatFileSize, formatFullName } from '@/shared/utils'

import type { DocumentsList } from '@/entities/document/types'

interface DocumentsTableProps {
	className?: string
	documents: DocumentsList[]
	isLoading: boolean
	isFetching: boolean
	onClick: (id: string) => void
}

export const DocumentsTable = ({
	className,
	documents,
	isLoading,
	isFetching,
	onClick,
}: DocumentsTableProps) => {
	if (!isLoading && documents.length === 0) {
		return (
			<div className='p-8 text-center text-muted hidden md:block'>
				Документы не найдены
			</div>
		)
	}

	return (
		<table className={cn('w-full rounded-xl overflow-hidden', className)}>
			<thead>
				<tr className='bg-wash'>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/4'>
						Файл
					</th>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/6'>
						Тип
					</th>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/5'>
						Привязан к
					</th>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/6'>
						Размер
					</th>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/6'>
						Дата
					</th>
				</tr>
			</thead>
			<tbody>
				{isLoading
					? Array.from({ length: 5 }).map((_, i) => (
							<tr key={i} className='border-b border-edge'>
								<td className='py-3 px-4'>
									<BaseSkeleton className='w-32 h-4' />
								</td>
								<td className='py-3 px-4'>
									<BaseSkeleton className='w-24 h-4' />
								</td>
								<td className='py-3 px-4'>
									<BaseSkeleton className='w-28 h-4' />
								</td>
								<td className='py-3 px-4'>
									<BaseSkeleton className='w-16 h-4' />
								</td>
								<td className='py-3 px-4'>
									<BaseSkeleton className='w-20 h-4' />
								</td>
							</tr>
						))
					: documents.map((doc) => (
							<DocumentRow
								key={doc.id}
								doc={doc}
								isFetching={isFetching}
								onClick={onClick}
							/>
						))}
			</tbody>
		</table>
	)
}

interface DocumentRowProps {
	doc: DocumentsList
	onClick: (id: string) => void
	isFetching: boolean
}

const DocumentRow = ({ doc, isFetching, onClick }: DocumentRowProps) => {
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
						? formatFullName(
								doc.investor.lastName,
								doc.investor.firstName,
								doc.investor.middleName,
							)
						: '—'

	return (
		<tr
			key={doc.id}
			className={cn(
				'border-b border-edge/50 last:border-b-0 hover:bg-wash/50 transition-colors cursor-pointer',
				isFetching && 'opacity-50 pointer-events-none',
			)}
			onClick={() => onClick(routes.documents.details(doc.id))}
		>
			<td className='py-3 px-4'>
				<div className='flex items-start gap-2'>
					<span className='text-lg'>{getFileIcon(doc.mimeType)}</span>
					<div>
						<div className='text-sm font-medium truncate'>
							{doc.originalName}
						</div>
						{doc.comments && (
							<div className='text-xs text-muted truncate'>{doc.comments}</div>
						)}
					</div>
				</div>
			</td>
			<td className='py-3 px-4 text-sm'>{typeConfig && typeConfig.label}</td>
			<td className='py-3 px-4 text-sm'>{linkedEntity}</td>
			<td className='py-3 px-4 text-sm text-muted'>
				{formatFileSize(doc.size)}
			</td>
			<td className='py-3 px-4 text-sm text-muted'>
				{formatDate(doc.createdAt)}
			</td>
		</tr>
	)
}
