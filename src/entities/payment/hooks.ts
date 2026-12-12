import {
	keepPreviousData,
	useMutation,
	useQuery,
	useQueryClient,
} from '@tanstack/react-query'

import { queryKeys } from '@/shared/lib/queryKeys'
import { cleanEmptyStrings, normalizeNotes } from '@/shared/utils'
import {
	createPaymentApi,
	deletePaymentApi,
	getPaymentByIdApi,
	getPaymentsApi,
	updatePaymentApi,
} from './api'

import type { PaymentFormValues } from '@/entities/payment/schemas'
import type { CreatePaymentInput, PaymentQueryParams } from './types'

const formValuesToPayload = (values: PaymentFormValues): CreatePaymentInput => {
	const cleaned = cleanEmptyStrings(values, ['comments', 'notes'])
	return {
		...cleaned,
		amount: Number(values.amount),
		notes: normalizeNotes(values.notes),
	} as CreatePaymentInput
}

export const usePayments = (params?: PaymentQueryParams) => {
	return useQuery({
		queryKey: queryKeys.payments.list(params),
		queryFn: () => getPaymentsApi(params).then((res) => res.data),
		placeholderData: keepPreviousData,
	})
}

export const usePaymentById = (id: string) => {
	return useQuery({
		queryKey: queryKeys.payments.detail(id),
		queryFn: () => getPaymentByIdApi(id).then((res) => res.data),
		enabled: !!id,
	})
}

export const useCreatePayment = () => {
	const queryClient = useQueryClient()
	return useMutation({
		mutationFn: (values: PaymentFormValues) =>
			createPaymentApi(formValuesToPayload(values)).then((res) => res.data),
		onSuccess: (_, values) => {
			queryClient.invalidateQueries({ queryKey: queryKeys.payments.lists() })
			queryClient.invalidateQueries({ queryKey: queryKeys.auditLogs.lists() })

			if (values.dealId) {
				queryClient.invalidateQueries({
					queryKey: queryKeys.deals.detail(values.dealId),
				})
			}
		},
	})
}

export const useUpdatePayment = () => {
	const queryClient = useQueryClient()
	return useMutation({
		mutationFn: ({ id, values }: { id: string; values: PaymentFormValues }) =>
			updatePaymentApi(id, formValuesToPayload(values)).then((res) => res.data),
		onSuccess: (_, { id, values }) => {
			queryClient.invalidateQueries({ queryKey: queryKeys.payments.lists() })
			queryClient.invalidateQueries({ queryKey: queryKeys.payments.detail(id) })
			queryClient.invalidateQueries({ queryKey: queryKeys.auditLogs.lists() })

			if (values.dealId) {
				queryClient.invalidateQueries({
					queryKey: queryKeys.deals.detail(values.dealId),
				})
			}
		},
	})
}

export const useDeletePayment = () => {
	const queryClient = useQueryClient()
	return useMutation({
		mutationFn: (id: string) => deletePaymentApi(id).then((res) => res.data),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: queryKeys.payments.lists() })
			queryClient.invalidateQueries({ queryKey: queryKeys.auditLogs.lists() })
		},
	})
}
