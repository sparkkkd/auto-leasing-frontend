import {
	keepPreviousData,
	useMutation,
	useQuery,
	useQueryClient,
} from '@tanstack/react-query'

import {
	deleteDocumentApi,
	downloadDocumentApi,
	getDocumentByIdApi,
	getDocumentsApi,
	getExpiringInsuranceApi,
	updateDocumentApi,
	uploadDocumentApi,
} from './api'

import type { DocumentQueryParams } from './types'

export const useDocuments = (params?: DocumentQueryParams) => {
	return useQuery({
		queryKey: ['documents', params],
		queryFn: () => getDocumentsApi(params).then((res) => res.data),
		placeholderData: keepPreviousData,
	})
}

export const useDocumentById = (id: string) =>
	useQuery({
		queryKey: ['document', id],
		queryFn: () => getDocumentByIdApi(id).then((res) => res.data),
		enabled: !!id,
	})

export const useUploadDocument = () => {
	const queryClient = useQueryClient()
	return useMutation({
		mutationFn: ({ formData }: { formData: FormData }) =>
			uploadDocumentApi(formData).then((res) => res.data),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['documents'] })
		},
	})
}

export const useUpdateDocument = () => {
	const queryClient = useQueryClient()
	return useMutation({
		mutationFn: ({ id, formData }: { id: string; formData: FormData }) =>
			updateDocumentApi(id, formData).then((res) => res.data),
		onSuccess: (_, { id }) => {
			queryClient.invalidateQueries({ queryKey: ['documents'] })
			queryClient.invalidateQueries({ queryKey: ['document', id] })
		},
	})
}

export const useDeleteDocument = () => {
	const queryClient = useQueryClient()
	return useMutation({
		mutationFn: (id: string) => deleteDocumentApi(id).then((res) => res.data),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['documents'] })
		},
	})
}

export const useDownloadDocument = () => {
	return useMutation({
		mutationFn: downloadDocumentApi,
	})
}

export const useExpiringInsurance = (days?: number) =>
	useQuery({
		queryKey: ['expiring-insurance', days],
		queryFn: () => getExpiringInsuranceApi(days).then((res) => res.data),
	})
