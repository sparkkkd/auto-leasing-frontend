import {
	keepPreviousData,
	useMutation,
	useQuery,
	useQueryClient,
} from '@tanstack/react-query'

import {
	createInvestorApi,
	deleteInvestorApi,
	getInvestorByIdApi,
	getInvestorsApi,
	updateInvestorApi,
} from './api'

import type { InvestorFormValues } from '@/entities/investor/schemas'
import {
	cleanEmptyStrings,
	normalizeNotes,
	normalizePhone,
} from '@/shared/utils'
import type { CreateInvestorInput, InvestorQueryParams } from './types'

const formValuesToPayload = (
	values: InvestorFormValues,
): CreateInvestorInput => {
	const cleaned = cleanEmptyStrings(values, [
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
	} as CreateInvestorInput
}

export const useInvestors = (params?: InvestorQueryParams) => {
	return useQuery({
		queryKey: ['investors', params],
		queryFn: () => getInvestorsApi(params).then((res) => res.data),
		placeholderData: keepPreviousData,
	})
}

export const useInvestorById = (id: string) => {
	return useQuery({
		queryKey: ['investor', id],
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
			queryClient.invalidateQueries({ queryKey: ['investors'] })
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
			queryClient.invalidateQueries({ queryKey: ['investors'] })
			queryClient.invalidateQueries({ queryKey: ['investor', id] })
		},
	})
}

export const useDeleteInvestor = () => {
	const queryClient = useQueryClient()
	return useMutation({
		mutationFn: (id: string) => deleteInvestorApi(id).then((res) => res.data),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['investors'] })
		},
	})
}
