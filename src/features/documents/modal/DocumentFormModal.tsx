import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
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
import {
	cn,
	formatCarName,
	formatFullName,
	formatInputDate,
	formatPaymentName,
	formInputClass,
} from '@/shared/utils'

import { Button, DateInput, FormField, Modal, Select } from '@/components/ui'

import type { DocumentListItem } from '@/entities/document/types'
import { useMediaQuery } from '@/shared/hooks'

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
	const isMobile = useMediaQuery('(max-width: 768px)')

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

	const clientOptions = useMemo(
		() =>
			(clientsData?.data ?? []).map((c) => ({
				value: c.id,
				label: `${c.lastName} ${c.firstName} ${c.middleName || ''}`.trim(),
			})),
		[clientsData],
	)

	const investorsOptions = useMemo(
		() =>
			(investorsData?.data ?? []).map((i) => ({
				value: i.id,
				label: formatFullName(i.lastName, i.firstName, i.middleName),
			})),
		[investorsData],
	)

	const carsOptions = useMemo(
		() =>
			(carsData?.data ?? []).map((c) => ({
				value: c.id,
				label: formatCarName(c),
			})),
		[carsData],
	)

	const dealsOptions = useMemo(
		() =>
			(dealsData?.data ?? []).map((d) => ({
				value: d.id,
				label: d.contractNumber,
			})),
		[dealsData],
	)

	const paymentsOptions = useMemo(
		() =>
			(paymentsData?.data ?? []).map((p) => ({
				value: p.id,
				label: formatPaymentName(p),
			})),
		[paymentsData],
	)

	const allowedTypeOptions = useMemo(() => {
		const types = preselectedEntity
			? ENTITY_ALLOWED_DOCUMENT_TYPES[preselectedEntity.type]
			: (Object.keys(DOCUMENT_TYPE_MAP) as (keyof typeof DOCUMENT_TYPE_MAP)[])

		return types.map((type) => ({
			value: type,
			label: DOCUMENT_TYPE_MAP[type].label,
		}))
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
				clientId: document.client?.id || '',
				investorId: document.investor?.id || '',
				dealId: document.deal?.id || '',
				paymentId: document.payment?.id || '',
				carId: document.car?.id || '',
				expiresAt: formatInputDate(document.expiresAt),
				comments: document.comments || '',
				notes: (document.notes || []).join('\n'),
			})
		} else {
			const baseValues: DocumentFormValues = {
				type: allowedTypeOptions[0].value || 'OTHER',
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
	}, [isOpen, document, preselectedEntity, form, allowedTypeOptions])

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
					<Controller
						name='type'
						control={form.control}
						render={({ field }) => (
							<Select
								options={allowedTypeOptions}
								value={field.value}
								onChange={field.onChange}
								isError={!!form.formState.errors.type?.message}
								isClearable={false}
								isSearchable={false}
								className='py-2 md:py-0'
								useNative={isMobile}
							/>
						)}
					/>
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
								<Controller
									name='clientId'
									control={form.control}
									render={({ field }) => (
										<Select
											options={clientOptions}
											value={field.value}
											onChange={field.onChange}
											isError={!!form.formState.errors.clientId?.message}
											placeholder='Выберите клиента...'
											isClearable
											isSearchable
											isMobile={isMobile}
										/>
									)}
								/>
							</FormField>

							<FormField
								label='Инвестор'
								error={form.formState.errors.investorId?.message}
							>
								<Controller
									name='investorId'
									control={form.control}
									render={({ field }) => (
										<Select
											options={investorsOptions}
											value={field.value}
											onChange={field.onChange}
											isError={!!form.formState.errors.investorId?.message}
											placeholder='Выберите инвестора...'
											isClearable
											isSearchable
											isMobile={isMobile}
										/>
									)}
								/>
							</FormField>

							<FormField
								label='Сделка'
								error={form.formState.errors.dealId?.message}
							>
								<Controller
									name='dealId'
									control={form.control}
									render={({ field }) => (
										<Select
											options={dealsOptions}
											value={field.value}
											onChange={field.onChange}
											isError={!!form.formState.errors.dealId?.message}
											placeholder='Выберите сделку...'
											isClearable
											isSearchable
											isMobile={isMobile}
										/>
									)}
								/>
							</FormField>

							<FormField
								label='Платеж'
								error={form.formState.errors.paymentId?.message}
							>
								<Controller
									name='paymentId'
									control={form.control}
									render={({ field }) => (
										<Select
											options={paymentsOptions}
											value={field.value}
											onChange={field.onChange}
											isError={!!form.formState.errors.investorId?.message}
											placeholder='Выберите платеж...'
											isClearable
											isSearchable
											isMobile={isMobile}
										/>
									)}
								/>
							</FormField>

							<FormField
								label='Машина'
								error={form.formState.errors.carId?.message}
							>
								<Controller
									name='carId'
									control={form.control}
									render={({ field }) => (
										<Select
											options={carsOptions}
											value={field.value}
											onChange={field.onChange}
											isError={!!form.formState.errors.carId?.message}
											placeholder='Выберите машину...'
											isClearable
											isSearchable
											isMobile={isMobile}
										/>
									)}
								/>
							</FormField>
						</>
					)}
				</div>

				<FormField
					label='Срок действия'
					error={form.formState.errors.expiresAt?.message}
				>
					<Controller
						control={form.control}
						name='expiresAt'
						render={({ field }) => (
							<DateInput
								className='w-full'
								inputClassName={cn(
									formInputClass(!!form.formState.errors.expiresAt),
									'py-2',
								)}
								value={field.value || ''}
								onChange={field.onChange}
								onBlur={field.onBlur}
								name={field.name}
							/>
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
							'resize-none font-mono text-base',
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
