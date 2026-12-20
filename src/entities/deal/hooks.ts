import {
	keepPreviousData,
	useMutation,
	useQuery,
	useQueryClient,
} from '@tanstack/react-query'

import { queryKeys } from '@/shared/lib/queryKeys'
import {
	cleanEmptyStrings,
	formatDateForApi,
	normalizeNotes,
} from '@/shared/utils'

import {
	createDealApi,
	deleteDealApi,
	getDealByIdApi,
	getDealsActivePartiesApi,
	getDealsApi,
	getInvestorOverduePaymentsApi,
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
		notes: normalizeNotes(values.notes),
		investors: values.investors.map((inv) => ({
			investorId: inv.investorId,
			investorTotalAmount: Number(inv.investorTotalAmount),
			investorFirstPaymentDate:
				formatDateForApi(inv.investorFirstPaymentDate) || undefined,
			investorMarkupPercent: Number(inv.investorMarkupPercent),
			investorMarkup: Number(inv.investorMarkup),
			investorTotalReturn: Number(inv.investorTotalReturn),
			investorMonthlyPayment: Number(inv.investorMonthlyPayment),
		})),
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
	const { clientId, carId, ...rest } = cleaned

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
		notes: normalizeNotes(values.notes),
		investors: values.investors.map((inv) => ({
			investorId: inv.investorId,
			investorTotalAmount: Number(inv.investorTotalAmount),
			investorFirstPaymentDate:
				formatDateForApi(inv.investorFirstPaymentDate) || undefined,
			investorMarkupPercent: Number(inv.investorMarkupPercent),
			investorMarkup: Number(inv.investorMarkup),
			investorTotalReturn: Number(inv.investorTotalReturn),
			investorMonthlyPayment: Number(inv.investorMonthlyPayment),
		})),
	} as UpdateDealInput
}

export const useDeals = (params?: DealQueryParams) => {
	return useQuery({
		queryKey: queryKeys.deals.list(params),
		queryFn: () => getDealsApi(params).then((res) => res.data),
		placeholderData: keepPreviousData,
	})
}

export const useDealsActiveParties = () => {
	return useQuery({
		queryKey: queryKeys.deals.activeParties(),
		queryFn: () => getDealsActivePartiesApi().then((res) => res.data),
		placeholderData: keepPreviousData,
	})
}

export const useDealById = (id: string) => {
	return useQuery({
		queryKey: queryKeys.deals.detail(id),
		queryFn: () => getDealByIdApi(id).then((res) => res.data),
		enabled: !!id,
	})
}

export const useCreateDeal = () => {
	const queryClient = useQueryClient()
	return useMutation({
		mutationFn: (values: DealFormValues) =>
			createDealApi(formValuesToCreatePayload(values)).then((res) => res.data),
		onSuccess: (_, values) => {
			queryClient.invalidateQueries({ queryKey: queryKeys.deals.lists() })
			queryClient.invalidateQueries({ queryKey: queryKeys.auditLogs.lists() })
			queryClient.invalidateQueries({
				queryKey: queryKeys.deals.activeParties(),
			})

			if (values.clientId) {
				queryClient.invalidateQueries({
					queryKey: queryKeys.clients.paymentSchedule(values.clientId),
				})
				queryClient.invalidateQueries({
					queryKey: queryKeys.clients.detail(values.clientId),
				})
			}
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
			queryClient.invalidateQueries({ queryKey: queryKeys.deals.lists() })
			queryClient.invalidateQueries({ queryKey: queryKeys.deals.detail(id) })
			queryClient.invalidateQueries({ queryKey: queryKeys.cars.lists() })
			queryClient.invalidateQueries({ queryKey: queryKeys.overduePayments.all })
			queryClient.invalidateQueries({
				queryKey: queryKeys.investorOverduePayments.all,
			})
			queryClient.invalidateQueries({ queryKey: queryKeys.auditLogs.lists() })
		},
	})
}

export const useDeleteDeal = () => {
	const queryClient = useQueryClient()
	return useMutation({
		mutationFn: (id: string) => deleteDealApi(id).then((res) => res.data),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: queryKeys.deals.lists() })
			queryClient.invalidateQueries({ queryKey: queryKeys.auditLogs.lists() })
			queryClient.invalidateQueries({
				queryKey: queryKeys.deals.activeParties(),
			})
		},
	})
}

export const useOverduePayments = () => {
	return useQuery({
		queryKey: queryKeys.overduePayments.all,
		queryFn: () => getOverduePaymentsApi().then((res) => res.data),
		refetchInterval: 10 * 60 * 1000,
	})
}

export const useInvestorOverduePayments = () => {
	return useQuery({
		queryKey: queryKeys.investorOverduePayments.all,
		queryFn: () => getInvestorOverduePaymentsApi().then((res) => res.data),
		refetchInterval: 10 * 60 * 1000,
	})
}
