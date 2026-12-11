import { getExpiryStatus, getFileIcon } from '@/entities/document/'
import { DOCUMENT_TYPE_MAP } from '@/shared/constants'
import { cn, formatDate, formatFileSize } from '@/shared/utils'

import { Badge, Card } from '@/components/ui'

import type { DocumentInfo } from '@/entities/document/types'
import { DownloadDocumentButton } from '@/shared/components/DownloadDocumentButton'

interface DocumentsSectionProps {
	className?: string
	documents: DocumentInfo[]
	title?: string
	emptyMessage?: string
	downloadUrl?: (id: string) => string
	showExpiryStatus?: boolean
}

export const DocumentsSection = ({
	className,
	documents,
	title = 'Документы',
	emptyMessage = 'Документы не прикреплены',
	showExpiryStatus = false,
}: DocumentsSectionProps) => {
	if (documents.length === 0) {
		return (
			<Card>
				<h2 className='text-lg font-semibold mb-2'>{title}</h2>
				<p className='text-sm text-muted'>{emptyMessage}</p>
			</Card>
		)
	}

	return (
		<Card padding='none' className={cn(className)}>
			<div className='p-4 border-b border-edge'>
				<h2 className='text-lg font-semibold'>{title}</h2>
			</div>

			<div className='divide-y divide-edge'>
				{documents.map((doc) => (
					<DocumentInfo
						key={doc.id}
						doc={doc}
						showExpiryStatus={showExpiryStatus}
					/>
				))}
			</div>
		</Card>
	)
}

interface DocumentInfoProps {
	doc: DocumentInfo
	showExpiryStatus: boolean
}

const DocumentInfo = ({ doc, showExpiryStatus }: DocumentInfoProps) => {
	const typeConfig = doc.type ? DOCUMENT_TYPE_MAP[doc.type] : null
	const expiryStatus = showExpiryStatus ? getExpiryStatus(doc.expiresAt) : null

	return (
		<div
			key={doc.id}
			className='p-4 flex items-start gap-4 hover:bg-wash/50 transition-colors relative'
		>
			<div className='text-2xl shrink-0'>{getFileIcon(doc.mimeType)}</div>

			<div className='flex-1 min-w-0'>
				<div className='flex items-center gap-2 flex-wrap'>
					<span className='text-sm font-medium truncate'>
						{doc.originalName}
					</span>
					<div className='flex gap-2'>
						{typeConfig && (
							<Badge variant={typeConfig.variant} className='text-[10px]'>
								{typeConfig.label}
							</Badge>
						)}
						{expiryStatus && (
							<Badge variant={expiryStatus.variant} className='text-[10px]'>
								{expiryStatus.label}
							</Badge>
						)}
					</div>
				</div>
				<div className='mt-0.5 text-xs text-muted'>
					{formatFileSize(doc.size)} · загружен {formatDate(doc.createdAt)}
				</div>
				<div className='mt-0.5 text-xs text-muted'>
					{doc.comments && ` · ${doc.comments}`}
				</div>
			</div>

			<DownloadDocumentButton
				className='p-1.5 rounded-full border-accent/80 text-accent hover:bg-accent/10'
				documentId={doc.id}
				fallbackName={doc.originalName}
			/>
		</div>
	)
}
