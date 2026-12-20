import {
	keepPreviousData,
	useMutation,
	useQuery,
	useQueryClient,
} from '@tanstack/react-query'
import toast from 'react-hot-toast'

import { getApiErrorMessage } from '@/shared/api/api-error'
import { queryKeys } from '@/shared/lib/queryKeys'
import {
	deleteDocumentApi,
	downloadDocumentApi,
	generateClientContractApi,
	generateInvestorContractApi,
	getDocumentByIdApi,
	getDocumentsApi,
	getExpiringInsuranceApi,
	updateDocumentApi,
	uploadDocumentApi,
} from './api'

import type { DocumentQueryParams } from './types'

export const useDocuments = (params?: DocumentQueryParams) => {
	return useQuery({
		queryKey: queryKeys.documents.list(params),
		queryFn: () => getDocumentsApi(params).then((res) => res.data),
		placeholderData: keepPreviousData,
	})
}

export const useDocumentById = (id: string) =>
	useQuery({
		queryKey: queryKeys.documents.detail(id),
		queryFn: () => getDocumentByIdApi(id).then((res) => res.data),
		enabled: !!id,
	})

export const useUploadDocument = () => {
	const queryClient = useQueryClient()
	return useMutation({
		mutationFn: ({ formData }: { formData: FormData }) =>
			uploadDocumentApi(formData).then((res) => res.data),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: queryKeys.documents.lists() })
			queryClient.invalidateQueries({ queryKey: queryKeys.auditLogs.lists() })
		},
	})
}

export const useUpdateDocument = () => {
	const queryClient = useQueryClient()
	return useMutation({
		mutationFn: ({ id, formData }: { id: string; formData: FormData }) =>
			updateDocumentApi(id, formData).then((res) => res.data),
		onSuccess: (_, { id }) => {
			queryClient.invalidateQueries({ queryKey: queryKeys.documents.lists() })
			queryClient.invalidateQueries({
				queryKey: queryKeys.documents.detail(id),
			})
			queryClient.invalidateQueries({ queryKey: queryKeys.auditLogs.lists() })
		},
	})
}

export const useDeleteDocument = () => {
	const queryClient = useQueryClient()
	return useMutation({
		mutationFn: (id: string) => deleteDocumentApi(id).then((res) => res.data),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: queryKeys.documents.lists() })
			queryClient.invalidateQueries({ queryKey: queryKeys.auditLogs.lists() })
		},
	})
}

export const useDownloadDocument = () => {
	const mutation = useMutation({
		mutationFn: async ({
			id,
			fallbackName,
		}: {
			id: string
			fallbackName: string
		}) => {
			const response = await downloadDocumentApi(id)

			const contentDisposition = response.headers['content-disposition']
			let filename = fallbackName

			if (contentDisposition) {
				const filenameMatch = contentDisposition.match(
					/filename\*?=(?:UTF-8'')?["']?([^"';]+)["']?/i,
				)
				if (filenameMatch?.[1]) {
					filename = decodeURIComponent(filenameMatch[1])
				}
			}

			const blob = new Blob([response.data])

			const url = window.URL.createObjectURL(blob)
			const link = document.createElement('a')
			link.href = url
			link.download = filename
			document.body.appendChild(link)
			link.click()
			document.body.removeChild(link)
			window.URL.revokeObjectURL(url)
		},
		onError: (error) => {
			toast.error(getApiErrorMessage(error) || 'Ошибка скачивания документа')
		},
	})

	return {
		download: mutation.mutateAsync,
		isDownloading: mutation.isPending,
	}
}

export const useExpiringInsurance = (days?: number) =>
	useQuery({
		queryKey: queryKeys.documents.expiringInsurance(days),
		queryFn: () => getExpiringInsuranceApi(days).then((res) => res.data),
	})

export const useGenerateClientDocument = (options?: {
	onSuccess?: () => void
	onError?: () => void
}) => {
	return useMutation({
		mutationFn: async ({
			dealId,
			contractNumber,
		}: {
			dealId: string
			contractNumber?: string
		}) => {
			const blob = await generateClientContractApi(dealId)

			const url = window.URL.createObjectURL(blob)
			const link = document.createElement('a')
			link.href = url
			link.download = `Договор_клиента-${dealId.slice(0, 8)}-${contractNumber || ''}.docx`
			document.body.appendChild(link)
			link.click()
			link.remove()
			window.URL.revokeObjectURL(url)

			return { dealId }
		},
		onSuccess: () => {
			toast.success('Договор с клиентом успешно сгенерирован')
			options?.onSuccess?.()
		},
		onError: () => {
			toast.error('Ошибка генерации договора с клиентом')
			options?.onError?.()
		},
	})
}

export const useGenerateInvestorDocument = (options?: {
	onSuccess?: () => void
	onError?: () => void
}) => {
	return useMutation({
		mutationFn: async ({
			dealId,
			investorId,
			investorName,
		}: {
			dealId: string
			investorId: string
			investorName?: string
		}) => {
			const blob = await generateInvestorContractApi(dealId, investorId)

			const url = window.URL.createObjectURL(blob)
			const link = document.createElement('a')
			link.href = url
			const safeName = investorName
				? investorName.replace(/\s+/g, '_')
				: investorId.slice(0, 8)
			link.download = `Договор_инвестора-${dealId.slice(0, 8)}-${safeName}.docx`
			document.body.appendChild(link)
			link.click()
			link.remove()
			window.URL.revokeObjectURL(url)

			return { dealId, investorId }
		},
		onSuccess: () => {
			toast.success('Договор с инвестором успешно сгенерирован')
			options?.onSuccess?.()
		},
		onError: () => {
			toast.error('Ошибка генерации договора с инвестором')
			options?.onError?.()
		},
	})
}
