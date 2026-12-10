import {
	keepPreviousData,
	useMutation,
	useQuery,
	useQueryClient,
} from '@tanstack/react-query'

import {
	createClientApi,
	deleteClientApi,
	getClientByIdApi,
	getClientPaymentScheduleApi,
	getClientsApi,
	updateClientApi,
} from './api'

import {
	cleanEmptyStrings,
	normalizeNotes,
	normalizePassport,
	normalizePhone,
} from '@/shared/utils'

import type { ClientFormValues } from '@/entities/client/schemas'
import type { ClientsQueryParams, CreateClientInput } from './types'

const formValuesToPayload = (values: ClientFormValues): CreateClientInput => {
	const cleaned = cleanEmptyStrings(values, [
		'middleName',
		'email',
		'comments',
		'notes',
	])
	return {
		...cleaned,
		phone: normalizePhone(values.phone),
		passportData: normalizePassport(values.passportData),
		notes: normalizeNotes(values.notes),
	} as CreateClientInput
}

export const useClients = (params?: ClientsQueryParams) => {
	return useQuery({
		queryKey: ['clients', params],
		queryFn: () => getClientsApi(params).then((res) => res.data),
		placeholderData: keepPreviousData,
	})
}

export const useClientById = (id: string) => {
	return useQuery({
		queryKey: ['client', id],
		queryFn: () => getClientByIdApi(id).then((res) => res.data),
		enabled: !!id,
	})
}

export const useCreateClient = () => {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: (values: ClientFormValues) =>
			createClientApi(formValuesToPayload(values)).then((res) => res.data),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['clients'] })
		},
	})
}

export const useUpdateClient = () => {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: ({ id, values }: { id: string; values: ClientFormValues }) =>
			updateClientApi(id, formValuesToPayload(values)).then((res) => res.data),
		onSuccess: (_, { id }) => {
			queryClient.invalidateQueries({ queryKey: ['clients'] })
			queryClient.invalidateQueries({ queryKey: ['client', id] })
		},
	})
}

export const useDeleteClient = () => {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: (id: string) => deleteClientApi(id).then((res) => res.data),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['clients'] })
		},
	})
}

export const useClientPaymentSchedule = (clientId: string) => {
	return useQuery({
		queryKey: ['client-payment-schedule', clientId],
		queryFn: () =>
			getClientPaymentScheduleApi(clientId).then((res) => res.data),
		enabled: !!clientId,
	})
}
