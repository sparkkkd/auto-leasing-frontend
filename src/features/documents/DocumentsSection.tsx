import { getExpiryStatus, getFileIcon } from '@/entities/document/'
import { DOCUMENT_TYPE_MAP } from '@/shared/constants'
import { cn, formatDate, formatFileSize } from '@/shared/utils'

import { Badge, Card } from '@/components/ui'

import type { DocumentInfo } from '@/entities/document/types'
import { useMediaQuery } from '@/shared/hooks'
import { DownloadIcon } from '@/shared/icons/DownloadIcon'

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
	downloadUrl = (id: string) => `/api/documents/${id}/download`,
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
						downloadUrl={downloadUrl}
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
	downloadUrl: (id: string) => string
}

const DocumentInfo = ({
	doc,
	showExpiryStatus,
	downloadUrl,
}: DocumentInfoProps) => {
	const isMobile = useMediaQuery('(max-width: 415px)')

	const typeConfig = doc.type ? DOCUMENT_TYPE_MAP[doc.type] : null
	const expiryStatus = showExpiryStatus ? getExpiryStatus(doc.expiresAt) : null

	return (
		<div
			key={doc.id}
			className='p-4 flex items-start gap-4 hover:bg-wash/50 transition-colors relative'
		>
			{/* Иконка файла */}
			<div className='text-2xl shrink-0'>{getFileIcon(doc.mimeType)}</div>

			{/* Инфо */}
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

			{/* Скачать */}
			<a
				href={downloadUrl(doc.id)}
				download={doc.originalName}
				className={cn(
					'px-3 py-1.5 text-xs font-medium text-accent border border-accent/30 rounded-lg',
					'max-[416px]:p-1 max-[416px]:rounded-full max-[416px]:border-accent/70 max-[416px]:absolute max-[416px]:right-4 max-[416px]:bottom-4 active:bg-accent/40',
					'hover:bg-accent/10 transition-colors shrink-0',
				)}
			>
				{!isMobile ? 'Скачать' : <DownloadIcon className='w-5 h-5' />}
			</a>
		</div>
	)
}
