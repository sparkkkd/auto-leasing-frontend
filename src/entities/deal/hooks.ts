import {
	keepPreviousData,
	useMutation,
	useQuery,
	useQueryClient,
} from '@tanstack/react-query'

import {
	cleanEmptyStrings,
	formatDateForApi,
	normalizeNotes,
} from '@/shared/utils'
import {
	createDealApi,
	deleteDealApi,
	getDealByIdApi,
	getDealsApi,
	getOverduePaymentsApi,
	updateDealApi,
} from './api'

import type { DealFormValues } from '@/entities/deal/schemas'
import type { CreateDealInput, DealQueryParams, UpdateDealInput } from './types'

const formValuesToCreatePayload = (values: DealFormValues): CreateDealInput => {
	const cleaned = cleanEmptyStrings(values, [
		'contractScanId',
		'investorContractScanId',
		'comments',
		'notes',
		'status',
	])

	return {
		...cleaned,
		startDate: formatDateForApi(values.startDate),
		endDate: formatDateForApi(values.endDate),
		term: Number(values.term),
		firstPayment: Number(values.firstPayment),
		monthlyPayment: Number(values.monthlyPayment),
		finalCarPrice: Number(values.finalCarPrice),
		clientTotalAmount: Number(values.clientTotalAmount),
		investorTotalAmount: Number(values.investorTotalAmount),
		notes: normalizeNotes(values.notes),
	} as CreateDealInput
}

const formValuesToUpdatePayload = (values: DealFormValues): UpdateDealInput => {
	const cleaned = cleanEmptyStrings(values, [
		'contractScanId',
		'investorContractScanId',
		'comments',
		'notes',
		'status',
	])

	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const { clientId, carId, investorId, ...rest } = cleaned

	return {
		...rest,
		contractNumber: values.contractNumber,
		startDate: formatDateForApi(values.startDate),
		endDate: formatDateForApi(values.endDate),
		term: Number(values.term),
		firstPayment: Number(values.firstPayment),
		monthlyPayment: Number(values.monthlyPayment),
		finalCarPrice: Number(values.finalCarPrice),
		clientTotalAmount: Number(values.clientTotalAmount),
		investorTotalAmount: Number(values.investorTotalAmount),
		notes: normalizeNotes(values.notes),
	} as UpdateDealInput
}

export const useDeals = (params?: DealQueryParams) => {
	return useQuery({
		queryKey: ['deals', params],
		queryFn: () => getDealsApi(params).then((res) => res.data),
		placeholderData: keepPreviousData,
	})
}

export const useDealById = (id: string) => {
	return useQuery({
		queryKey: ['deal', id],
		queryFn: () => getDealByIdApi(id).then((res) => res.data),
		enabled: !!id,
	})
}

export const useCreateDeal = () => {
	const queryClient = useQueryClient()
	return useMutation({
		mutationFn: (values: DealFormValues) =>
			createDealApi(formValuesToCreatePayload(values)).then((res) => res.data),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['deals'] })
		},
	})
}

export const useUpdateDeal = () => {
	const queryClient = useQueryClient()
	return useMutation({
		mutationFn: ({ id, values }: { id: string; values: DealFormValues }) =>
			updateDealApi(id, formValuesToUpdatePayload(values)).then(
				(res) => res.data,
			),
		onSuccess: (_, { id }) => {
			queryClient.invalidateQueries({ queryKey: ['deals'] })
			queryClient.invalidateQueries({ queryKey: ['deal', id] })
		},
	})
}

export const useDeleteDeal = () => {
	const queryClient = useQueryClient()
	return useMutation({
		mutationFn: (id: string) => deleteDealApi(id).then((res) => res.data),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['deals'] })
		},
	})
}

export const useOverduePayments = () => {
	return useQuery({
		queryKey: ['overdue-payments'],
		queryFn: () => getOverduePaymentsApi().then((res) => res.data),
		refetchInterval: 10 * 60 * 1000,
	})
}
