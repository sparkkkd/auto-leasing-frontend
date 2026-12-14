import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

import { useCars } from '@/entities/car'
import { useClients } from '@/entities/client'
import { useDeals } from '@/entities/deal'
import {
	buildFormData,
	ENTITY_ALLOWED_DOCUMENT_TYPES,
	type EntityTypeKey,
} from '@/entities/document'
import { useUpdateDocument, useUploadDocument } from '@/entities/document/hooks'
import {
	documentFormSchema,
	type DocumentFormValues,
} from '@/entities/document/schemas'
import { useInvestors } from '@/entities/investor'
import { usePayments } from '@/entities/payment'
import { getApiErrorMessage } from '@/shared/api/api-error'
import { DOCUMENT_TYPE_MAP } from '@/shared/constants'
import { cn, formatInputDate, formInputClass } from '@/shared/utils'

import { Button, FormField, Modal } from '@/components/ui'

import type { DocumentListItem } from '@/entities/document/types'

interface DocumentFormModalProps {
	isOpen: boolean
	onClose: () => void
	document?: DocumentListItem | null
	preselectedEntity?: {
		type: EntityTypeKey
		id: string
		displayName: string
	}
	onSuccess?: () => void
}

export const DocumentFormModal = ({
	isOpen,
	onClose,
	document,
	preselectedEntity,
	onSuccess,
}: DocumentFormModalProps) => {
	const isEdit = !!document
	const title = isEdit ? 'Редактировать документ' : 'Новый документ'

	const uploadMutation = useUploadDocument()
	const updateMutation = useUpdateDocument()

	const [selectedFile, setSelectedFile] = useState<File | null>(null)
	const [fileKey, setFileKey] = useState(0)
	const fileInputRef = useRef<HTMLInputElement>(null)

	const { data: clientsData } = useClients({ limit: 1000 })
	const { data: investorsData } = useInvestors({ limit: 1000 })
	const { data: carsData } = useCars({ limit: 1000 })
	const { data: dealsData } = useDeals({ limit: 1000 })
	const { data: paymentsData } = usePayments({ limit: 1000 })

	const clients = clientsData?.data ?? []
	const investors = investorsData?.data ?? []
	const cars = carsData?.data ?? []
	const deals = dealsData?.data ?? []
	const payments = paymentsData?.data ?? []

	const allowedTypes = useMemo(() => {
		return preselectedEntity
			? ENTITY_ALLOWED_DOCUMENT_TYPES[preselectedEntity.type]
			: (Object.keys(DOCUMENT_TYPE_MAP) as (keyof typeof DOCUMENT_TYPE_MAP)[])
	}, [preselectedEntity])

	const form = useForm<DocumentFormValues>({
		resolver: zodResolver(documentFormSchema),
		defaultValues: {
			type: 'OTHER',
			clientId: '',
			investorId: '',
			dealId: '',
			paymentId: '',
			carId: '',
			expiresAt: '',
			comments: '',
			notes: '',
		},
	})

	useEffect(() => {
		if (!isOpen) return

		if (document) {
			form.reset({
				type: document.type || 'OTHER',
				clientId: document.clientId || '',
				investorId: document.investorId || '',
				dealId: document.dealId || '',
				paymentId: document.paymentId || '',
				carId: document.carId || '',
				expiresAt: formatInputDate(document.expiresAt),
				comments: document.comments || '',
				notes: (document.notes || []).join('\n'),
			})
		} else {
			const baseValues: DocumentFormValues = {
				type: allowedTypes[0] || 'OTHER',
				clientId: '',
				investorId: '',
				dealId: '',
				paymentId: '',
				carId: '',
				expiresAt: '',
				comments: '',
				notes: '',
			}

			if (preselectedEntity) {
				const entityKey =
					`${preselectedEntity.type}Id` as keyof DocumentFormValues
				// @ts-expect-error - //
				baseValues[entityKey] = preselectedEntity.id
			}

			form.reset(baseValues)
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [isOpen, document, preselectedEntity, form])

	const isSubmitting = uploadMutation.isPending || updateMutation.isPending

	const resetFile = () => {
		setSelectedFile(null)
		setFileKey((prev) => prev + 1)
	}

	const handleClose = () => {
		resetFile()
		onClose()
	}

	const onSubmit = async (values: DocumentFormValues) => {
		const formData = buildFormData(values, selectedFile)

		const promise =
			isEdit && document
				? updateMutation.mutateAsync({ id: document.id, formData })
				: uploadMutation.mutateAsync({ formData })

		toast.promise(
			promise,
			{
				loading: 'Сохранение...',
				success: isEdit ? 'Документ обновлён' : 'Документ загружен',
				error: (err) => getApiErrorMessage(err) || 'Ошибка сохранения',
			},
			{ position: 'top-center' },
		)

		promise
			.then(() => {
				resetFile()
				onSuccess?.()
				onClose()
			})
			.catch(() => {})
	}

	return (
		<Modal isOpen={isOpen} onClose={handleClose} title={title} size='2xl'>
			<form
				onSubmit={form.handleSubmit(onSubmit)}
				noValidate
				className='space-y-4'
			>
				<FormField
					label='Тип документа'
					required
					error={form.formState.errors.type?.message}
				>
					<select
						{...form.register('type')}
						className={cn(
							formInputClass(!!form.formState.errors.type),
							'cursor-pointer',
						)}
					>
						{allowedTypes.map((type) => (
							<option key={type} value={type}>
								{DOCUMENT_TYPE_MAP[type].label}
							</option>
						))}
					</select>
				</FormField>

				<div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
					{preselectedEntity ? (
						<FormField label='Привязано к'>
							<input
								type='text'
								disabled
								value={preselectedEntity.displayName}
								className={cn(
									formInputClass(false),
									'bg-wash/50 text-muted cursor-not-allowed',
								)}
							/>
						</FormField>
					) : (
						<>
							<FormField
								label='Клиент'
								error={form.formState.errors.clientId?.message}
							>
								<select
									{...form.register('clientId')}
									className={cn(
										formInputClass(!!form.formState.errors.clientId),
										'cursor-pointer',
									)}
								>
									<option value=''>Не выбран</option>
									{clients.map((c) => (
										<option key={c.id} value={c.id}>
											{c.lastName} {c.firstName} {c.middleName}
										</option>
									))}
								</select>
							</FormField>

							<FormField
								label='Инвестор'
								error={form.formState.errors.investorId?.message}
							>
								<select
									{...form.register('investorId')}
									className={cn(
										formInputClass(!!form.formState.errors.investorId),
										'cursor-pointer',
									)}
								>
									<option value=''>Не выбран</option>
									{investors.map((i) => (
										<option key={i.id} value={i.id}>
											{i.name}
										</option>
									))}
								</select>
							</FormField>

							<FormField
								label='Сделка'
								error={form.formState.errors.dealId?.message}
							>
								<select
									{...form.register('dealId')}
									className={cn(
										formInputClass(!!form.formState.errors.dealId),
										'cursor-pointer',
									)}
								>
									<option value=''>Не выбрана</option>
									{deals.map((d) => (
										<option key={d.id} value={d.id}>
											{d.contractNumber}
										</option>
									))}
								</select>
							</FormField>

							<FormField
								label='Платеж'
								error={form.formState.errors.paymentId?.message}
							>
								<select
									{...form.register('paymentId')}
									className={cn(
										formInputClass(!!form.formState.errors.paymentId),
										'cursor-pointer',
									)}
								>
									<option value=''>Не выбран</option>
									{payments.map((p) => (
										<option key={p.id} value={p.id}>
											{p.deal?.contractNumber}
										</option>
									))}
								</select>
							</FormField>

							<FormField
								label='Машина'
								error={form.formState.errors.carId?.message}
							>
								<select
									{...form.register('carId')}
									className={cn(
										formInputClass(!!form.formState.errors.carId),
										'cursor-pointer',
									)}
								>
									<option value=''>Не выбрана</option>
									{cars.map((c) => (
										<option key={c.id} value={c.id}>
											{c.make} {c.model} {c.licensePlate || ''}
										</option>
									))}
								</select>
							</FormField>
						</>
					)}
				</div>

				<FormField
					label='Срок действия'
					error={form.formState.errors.expiresAt?.message}
				>
					<input
						type='date'
						{...form.register('expiresAt')}
						className={cn(
							formInputClass(!!form.formState.errors.expiresAt),
							'cursor-pointer',
						)}
					/>
				</FormField>

				<FormField
					label={isEdit ? 'Заменить файл (необязательно)' : 'Файл'}
					required={!isEdit}
					error={
						isEdit ? undefined : selectedFile ? undefined : 'Выберите файл'
					}
				>
					<div className='flex items-center gap-2'>
						<input
							key={fileKey}
							type='file'
							ref={fileInputRef}
							onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
							className='hidden'
							accept='.pdf,.jpg,.jpeg,.png,.doc,.docx'
						/>
						<Button
							type='button'
							variant='outline'
							size='sm'
							onClick={() => fileInputRef.current?.click()}
						>
							{selectedFile ? 'Изменить файл' : 'Выбрать файл'}
						</Button>
						<span className='text-sm text-muted truncate'>
							{selectedFile
								? selectedFile.name
								: isEdit && document
									? document.originalName
									: 'Файл не выбран'}
						</span>
					</div>
				</FormField>

				<FormField
					label='Комментарий'
					error={form.formState.errors.comments?.message}
				>
					<textarea
						{...form.register('comments')}
						rows={3}
						className={cn(
							formInputClass(!!form.formState.errors.comments),
							'resize-none',
						)}
						placeholder='Дополнительная информация'
					/>
				</FormField>

				<FormField
					label='Заметки'
					hint='Каждая строка — отдельная заметка'
					error={form.formState.errors.notes?.message}
				>
					<textarea
						{...form.register('notes')}
						rows={4}
						className={cn(
							formInputClass(!!form.formState.errors.notes),
							'resize-none font-mono text-sm',
						)}
						placeholder='Заметка 1&#10;Заметка 2'
					/>
				</FormField>

				<div className='flex items-center justify-end gap-2 pt-4 border-t border-edge'>
					<Button
						type='button'
						variant='outline'
						size='sm'
						onClick={handleClose}
						disabled={isSubmitting}
					>
						Отмена
					</Button>
					<Button
						type='submit'
						size='sm'
						className='text-wash'
						disabled={isSubmitting}
					>
						{isSubmitting
							? 'Сохранение...'
							: isEdit
								? 'Сохранить изменения'
								: 'Загрузить документ'}
					</Button>
				</div>
			</form>
		</Modal>
	)
}
