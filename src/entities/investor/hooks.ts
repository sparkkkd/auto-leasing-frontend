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
	normalizePassport,
	normalizePhone,
} from '@/shared/utils'
import {
	createInvestorApi,
	deleteInvestorApi,
	getInvestorByIdApi,
	getInvestorPaymentScheduleApi,
	getInvestorsApi,
	updateInvestorApi,
} from './api'

import type { InvestorFormValues } from '@/entities/investor/schemas'
import { getDealInvestorSchedulesApi } from '../deal/api'
import type { CreateInvestorInput, InvestorQueryParams } from './types'

const formValuesToPayload = (
	values: InvestorFormValues,
): CreateInvestorInput => {
	const cleaned = cleanEmptyStrings(values, [
		'middleName',
		'birthDate',
		'address',
		'passportData',
		'passportIssuer',
		'passportIssueDate',
		'passportCode',
		'contactPerson',
		'phone',
		'email',
		'bankDetails',
		'comments',
		'notes',
	])

	return {
		...cleaned,
		phone: values.phone ? normalizePhone(values.phone) : undefined,
		notes: normalizeNotes(values.notes),
		passportData: normalizePassport(values.passportData),
		passportIssueDate: formatDateForApi(values.passportIssueDate),
	} as CreateInvestorInput
}

export const useInvestors = (params?: InvestorQueryParams) => {
	return useQuery({
		queryKey: queryKeys.investors.list(params),
		queryFn: () => getInvestorsApi(params).then((res) => res.data),
		placeholderData: keepPreviousData,
	})
}

export const useInvestorById = (id: string) => {
	return useQuery({
		queryKey: queryKeys.investors.detail(id),
		queryFn: () => getInvestorByIdApi(id).then((res) => res.data),
		enabled: !!id,
	})
}

export const useCreateInvestor = () => {
	const queryClient = useQueryClient()
	return useMutation({
		mutationFn: (values: InvestorFormValues) =>
			createInvestorApi(formValuesToPayload(values)).then((res) => res.data),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: queryKeys.investors.lists() })
			queryClient.invalidateQueries({ queryKey: queryKeys.auditLogs.lists() })
		},
	})
}

export const useUpdateInvestor = () => {
	const queryClient = useQueryClient()
	return useMutation({
		mutationFn: ({ id, values }: { id: string; values: InvestorFormValues }) =>
			updateInvestorApi(id, formValuesToPayload(values)).then(
				(res) => res.data,
			),
		onSuccess: (_, { id }) => {
			queryClient.invalidateQueries({ queryKey: queryKeys.investors.lists() })
			queryClient.invalidateQueries({
				queryKey: queryKeys.investors.detail(id),
			})
			queryClient.invalidateQueries({ queryKey: queryKeys.auditLogs.lists() })
		},
	})
}

export const useDeleteInvestor = () => {
	const queryClient = useQueryClient()
	return useMutation({
		mutationFn: (id: string) => deleteInvestorApi(id).then((res) => res.data),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: queryKeys.investors.lists() })
			queryClient.invalidateQueries({ queryKey: queryKeys.auditLogs.lists() })
		},
	})
}

export const useInvestorPaymentSchedule = (id: string) => {
	return useQuery({
		queryKey: queryKeys.investors.paymentSchedule(id),
		queryFn: () => getInvestorPaymentScheduleApi(id).then((res) => res.data),
		enabled: !!id,
	})
}

export const useDealInvestorSchedules = (dealId: string) => {
	return useQuery({
		queryKey: queryKeys.deals.investorSchedules(dealId),
		queryFn: () => getDealInvestorSchedulesApi(dealId).then((res) => res.data),
		enabled: !!dealId,
	})
}
