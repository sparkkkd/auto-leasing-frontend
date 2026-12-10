import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

import { buildFormData } from '@/entities/document'
import { useUpdateDocument, useUploadDocument } from '@/entities/document/hooks'
import {
	documentFormSchema,
	type DocumentFormValues,
} from '@/entities/document/schemas'
import { getApiErrorMessage } from '@/shared/api/api-error'
import { DOCUMENT_TYPE_MAP } from '@/shared/constants'
import { cn, formatInputDate, formInputClass } from '@/shared/utils'

import { Button, FormField, Modal } from '@/components/ui'

import { useCars } from '@/entities/car'
import { useClients } from '@/entities/client'
import { useDeals } from '@/entities/deal'
import type { DocumentListItem } from '@/entities/document/types'
import { useInvestors } from '@/entities/investor'
import { usePayments } from '@/entities/payment'

interface DocumentFormModalProps {
	isOpen: boolean
	onClose: () => void
	document?: DocumentListItem | null
}

export const DocumentFormModal = ({
	isOpen,
	onClose,
	document,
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
				type: document.type,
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
			form.reset({
				type: 'OTHER',
				clientId: '',
				investorId: '',
				dealId: '',
				paymentId: '',
				carId: '',
				expiresAt: '',
				comments: '',
				notes: '',
			})
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [isOpen, document])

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
						{Object.entries(DOCUMENT_TYPE_MAP).map(([value, meta]) => (
							<option key={value} value={value}>
								{meta.label}
							</option>
						))}
					</select>
				</FormField>

				<div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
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
							{clients.map((client) => (
								<option key={client.id} value={client.id}>
									{client.lastName} {client.firstName} {client.middleName || ''}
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
							{investors.map((investor) => (
								<option key={investor.id} value={investor.id}>
									{investor.name}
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
							<option value=''>Не выбран</option>
							{deals.map((deal) => (
								<option key={deal.id} value={deal.id}>
									{deal.contractNumber}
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
							{payments.map((payment) => (
								<option key={payment.id} value={payment.id}>
									{payment.deal?.contractNumber} —{' '}
									{new Date(payment.paymentDate).toLocaleDateString()}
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
							<option value=''>Не выбран</option>
							{cars.map((car) => (
								<option key={car.id} value={car.id}>
									{car.make} {car.model} {car.licensePlate || ''}
								</option>
							))}
						</select>
					</FormField>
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
						className='text-sm'
						type='button'
						variant='outline'
						onClick={onClose}
						disabled={isSubmitting}
					>
						Отмена
					</Button>
					<Button
						className='text-sm text-wash'
						type='submit'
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
