import { useState } from 'react'
import toast from 'react-hot-toast'
import { useNavigate, useParams } from 'react-router-dom'

import { useDeleteDocument, useDocumentById } from '@/entities/document/hooks'
import { getApiErrorMessage } from '@/shared/api/api-error'
import { DOCUMENT_TYPE_MAP } from '@/shared/constants'
import { useBreadcrumbs, useConfirmDialog } from '@/shared/hooks'
import { useCan } from '@/shared/hooks/useCan'
import { routes } from '@/shared/routes'
import { formatDate, formatFileSize, formatFullName } from '@/shared/utils'

import {
	BackButton,
	Badge,
	Button,
	Card,
	ConfirmDialog,
	Spinner,
} from '@/components/ui'
import { DocumentFormModal } from '@/features/documents/modal/DocumentFormModal'
import { DownloadDocumentButton } from '@/shared/components/DownloadDocumentButton'

import { PdfPreview } from '@/features/documents/PdfPreview'
import type { Meta } from '@/shared/types'

export const DocumentDetailsPage = () => {
	const { can } = useCan()
	const isEmployee = can(['MANAGER', 'ADMIN'])
	const isAdmin = can(['ADMIN'])

	const navigate = useNavigate()

	const [isEditOpen, setIsEditOpen] = useState(false)

	const { id } = useParams<{ id: string }>()
	const { data: document, isLoading } = useDocumentById(id || '')

	const deleteMutation = useDeleteDocument()

	const confirmDialog = useConfirmDialog()

	useBreadcrumbs([
		'Рабочее пространство',
		'Документы',
		document ? `${document.originalName}` : '',
	])

	if (isLoading) {
		return (
			<div className='flex items-center justify-center min-h-[400px]'>
				<Spinner />
			</div>
		)
	}

	if (!document) {
		return (
			<div className='flex flex-col items-center justify-center min-h-[400px] gap-4'>
				<p className='text-lg text-muted'>Документ не найден</p>
				<BackButton onClick={() => navigate(routes.documents.list)} />
			</div>
		)
	}

	const handleDelete = () => {
		confirmDialog.open(async () => {
			try {
				await deleteMutation.mutateAsync(document.id)
				toast.success('Документ удален')
				navigate(routes.documents.list)
			} catch (error) {
				toast.error(getApiErrorMessage(error) || 'Ошибка удаления')
				throw error
			}
		})
	}

	const typeConfig = DOCUMENT_TYPE_MAP[document.type || 'OTHER']

	const isImage = document.mimeType.startsWith('image/')
	const isPdf = document.mimeType === 'application/pdf'

	const linkedEntity = document.car
		? {
				label: 'машине',
				labelInCard: 'машину',
				name: `${document.car.make} ${document.car.model} ${document.car.licensePlate || ''}`,
				route: routes.cars.details(document.car.id),
			}
		: document.deal
			? {
					label: 'сделке',
					labelInCard: 'сделку',
					name: document.deal.contractNumber,
					route: routes.deals.details(document.deal.id),
				}
			: document.payment
				? {
						label: 'платежу',
						labelInCard: 'платеж',
						name: `Платеж по ${document.payment.deal.contractNumber}`,
						route: routes.payments.details(document.payment.id),
					}
				: document.client
					? {
							label: 'клиенту',
							labelInCard: 'клиента',
							name: formatFullName(
								document.client.lastName,
								document.client.firstName,
								document.client.middleName,
							),
							route: routes.clients.details(document.client.id),
						}
					: document.investor
						? {
								label: 'инвестору',
								labelInCard: 'инвестора',

								name: formatFullName(
									document.investor.lastName,
									document.investor.firstName,
									document.investor.middleName,
								),

								route: routes.investors.details(document.investor.id),
							}
						: null

	const getExpiryStatus = (): Meta | null => {
		if (!document.expiresAt) return null

		const now = new Date()
		now.setHours(0, 0, 0, 0)
		const expires = new Date(document.expiresAt)
		const daysLeft = Math.floor(
			(expires.getTime() - now.getTime()) / (1000 * 60 * 60 * 24),
		)

		if (daysLeft < 0) {
			return {
				label: `Истекла (${Math.abs(daysLeft)} дн. назад)`,
				variant: 'danger',
			}
		}
		if (daysLeft <= 7) {
			return {
				label: `Истекает через ${daysLeft} дн.`,
				variant: 'warning',
			}
		}
		return {
			label: `Действует до ${formatDate(document.expiresAt)}`,
			variant: 'success',
		}
	}

	const expiryStatus = getExpiryStatus()

	return (
		<div className='space-y-6'>
			<BackButton onClick={() => navigate(routes.documents.list)} />

			<Card>
				<div className='flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4'>
					<div className='flex items-start gap-4'>
						<div className='text-4xl shrink-0'>
							{isImage
								? '🖼️'
								: document.mimeType === 'application/pdf'
									? '📄'
									: '📎'}
						</div>
						<div>
							<h1 className='text-xl font-bold break-all'>
								{document.originalName}
							</h1>
							<div className='mt-2 flex items-center gap-2 flex-wrap'>
								{typeConfig && (
									<Badge variant={typeConfig.variant}>{typeConfig.label}</Badge>
								)}
								{expiryStatus && (
									<Badge variant={expiryStatus.variant}>
										{expiryStatus.label}
									</Badge>
								)}
							</div>
							<div className='mt-2 text-sm text-muted'>
								Размер: {formatFileSize(document.size)}
							</div>
							<div className='mt-3 text-xs text-muted/70'>
								<div>Дата создания: {formatDate(document.createdAt)}</div>
								<div>
									Последний раз редактировали: {formatDate(document.updatedAt)}
								</div>
							</div>
						</div>
					</div>

					<div className='flex gap-2 shrink-0'>
						<DownloadDocumentButton
							documentId={document.id}
							fallbackName={document.originalName}
						/>

						{isEmployee && (
							<Button
								variant='outline'
								size='sm'
								onClick={() => setIsEditOpen(true)}
							>
								Редактировать
							</Button>
						)}

						{isAdmin && (
							<Button
								variant='danger'
								size='sm'
								onClick={handleDelete}
								disabled={deleteMutation.isPending}
							>
								Удалить
							</Button>
						)}
					</div>
				</div>
			</Card>

			{isImage && (
				<Card>
					<h2 className='text-lg font-semibold mb-4'>Превью</h2>
					<div className='flex items-center justify-center p-4'>
						<img
							// src={`/uploads/${document.fileName}`} dev only
							src={`${import.meta.env.VITE_API_URL}/uploads/${document.fileName}`}
							alt={document.originalName}
							className='max-w-full max-h-[600px] object-contain rounded'
						/>
					</div>
				</Card>
			)}

			{isPdf && (
				<Card>
					<h2 className='text-lg font-semibold mb-4'>Превью документа</h2>
					<PdfPreview documentId={document.id} />
				</Card>
			)}

			<Card>
				<h2 className='text-lg font-semibold mb-4'>Информация</h2>
				<div className='space-y-4'>
					<div>
						<div className='text-xs font-medium text-muted uppercase tracking-wider mb-1'>
							Имя файла
						</div>
						<div className='text-sm font-mono break-all'>
							{document.fileName}
						</div>
					</div>

					<div>
						<div className='text-xs font-medium text-muted uppercase tracking-wider mb-1'>
							Тип файла
						</div>
						<div className='text-sm'>{document.mimeType}</div>
					</div>

					{document.expiresAt && (
						<div>
							<div className='text-xs font-medium text-muted uppercase tracking-wider mb-1'>
								Срок действия
							</div>
							<div className='text-sm'>{formatDate(document.expiresAt)}</div>
						</div>
					)}

					{document.comments && (
						<div>
							<div className='text-xs font-medium text-muted uppercase tracking-wider mb-1'>
								Комментарий
							</div>
							<div className='text-sm whitespace-pre-wrap'>
								{document.comments}
							</div>
						</div>
					)}

					{document.notes.length > 0 && (
						<div>
							<div className='text-xs font-medium text-muted uppercase tracking-wider mb-2'>
								Заметки
							</div>
							<ul className='space-y-2'>
								{document.notes.map((note, index) => (
									<li
										key={index}
										className='text-sm bg-wash/50 p-2 rounded border border-edge'
									>
										<span className='text-muted'>{index + 1}.</span> {note}
									</li>
								))}
							</ul>
						</div>
					)}
				</div>
			</Card>

			{linkedEntity && (
				<Card>
					<h2 className='text-lg font-semibold mb-4'>
						Привязан к {linkedEntity.label}
					</h2>
					<button
						onClick={() => navigate(linkedEntity.route)}
						className='w-full p-4 border border-edge rounded-lg hover:bg-wash/50 transition-colors text-left group cursor-pointer'
					>
						<div className='text-sm font-semibold text-accent group-hover:underline'>
							{linkedEntity.name}
						</div>
						<div className='text-xs text-muted mt-1'>
							Открыть {linkedEntity.labelInCard.toLowerCase()} →
						</div>
					</button>
				</Card>
			)}

			{isEmployee && (
				<DocumentFormModal
					document={document}
					isOpen={isEditOpen}
					onClose={() => setIsEditOpen(false)}
				/>
			)}

			{isAdmin && (
				<ConfirmDialog
					isOpen={confirmDialog.isOpen}
					onClose={confirmDialog.close}
					onConfirm={confirmDialog.handleConfirm}
					title='Удалить документ?'
					message={`Документ ${typeConfig.label} «${document.originalName}» будет удален. Это действие нельзя отменить.`}
					confirmText='Удалить'
					variant='danger'
					isLoading={confirmDialog.isLoading}
				/>
			)}
		</div>
	)
}
