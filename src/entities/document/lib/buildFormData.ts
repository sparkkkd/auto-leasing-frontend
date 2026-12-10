import type { DocumentFormValues } from '@/entities/document/schemas'
import { formatDateForApi, normalizeNotes } from '@/shared/utils'

export const buildFormData = (
	values: DocumentFormValues,
	file?: File | null,
): FormData => {
	const formData = new FormData()

	if (file) {
		formData.append('file', file)
	}

	formData.append('type', values.type)

	if (values.clientId) formData.append('clientId', values.clientId)
	if (values.investorId) formData.append('investorId', values.investorId)
	if (values.dealId) formData.append('dealId', values.dealId)
	if (values.paymentId) formData.append('paymentId', values.paymentId)
	if (values.carId) formData.append('carId', values.carId)

	if (values.expiresAt) {
		formData.append('expiresAt', formatDateForApi(values.expiresAt))
	}
	if (values.comments) formData.append('comments', values.comments)

	const notesArray = normalizeNotes(values.notes)
	notesArray.forEach((note) => formData.append('notes', note))

	return formData
}
