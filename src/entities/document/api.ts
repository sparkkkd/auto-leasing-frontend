import api from '@/shared/api/axios'

import type { PaginatedResponse } from '@/shared/types'
import type {
	DocumentListItem,
	DocumentQueryParams,
	DocumentsList,
	ExpiringInsurance,
} from './types'

export const getDocumentsApi = (params?: DocumentQueryParams) =>
	api.get<PaginatedResponse<DocumentsList>>('/documents', { params })

export const getDocumentByIdApi = (id: string) =>
	api.get<DocumentListItem>(`/documents/${id}`)

export const uploadDocumentApi = (formData: FormData) =>
	api.post<DocumentListItem>('/documents/upload', formData, {
		headers: { 'Content-Type': 'multipart/form-data' },
	})

export const updateDocumentApi = (id: string, formData: FormData) =>
	api.patch<DocumentListItem>(`/documents/${id}`, formData, {
		headers: { 'Content-Type': 'multipart/form-data' },
	})

export const deleteDocumentApi = (id: string) => api.delete(`/documents/${id}`)

export const downloadDocumentApi = (id: string) =>
	api.get('/documents/:id/download'.replace(':id', id), {
		responseType: 'blob',
	})

export const getExpiringInsuranceApi = (days?: number) =>
	api.get<ExpiringInsurance[]>('/documents/insurance/expiring', {
		params: days ? { days } : undefined,
	})

export const generateClientContractApi = (dealId: string) =>
	api
		.get(`/documents/generate/client/${dealId}`, {
			responseType: 'blob',
		})
		.then((res) => res.data as Blob)

export const generateInvestorContractApi = (
	dealId: string,
	investorId: string,
) =>
	api
		.get(`/documents/generate/${dealId}/investor/${investorId}`, {
			responseType: 'blob',
		})
		.then((res) => res.data as Blob)
