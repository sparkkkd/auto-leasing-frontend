import {
	keepPreviousData,
	useMutation,
	useQuery,
	useQueryClient,
} from '@tanstack/react-query'

import { queryKeys } from '@/shared/lib/queryKeys'
import {
	cleanEmptyStrings,
	normalizeNotes,
	normalizePassport,
	normalizePhone,
} from '@/shared/utils'
import {
	createClientApi,
	deleteClientApi,
	getClientByIdApi,
	getClientPaymentScheduleApi,
	getClientsApi,
	updateClientApi,
} from './api'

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
		queryKey: queryKeys.clients.list(params),
		queryFn: () => getClientsApi(params).then((res) => res.data),
		placeholderData: keepPreviousData,
	})
}

export const useClientById = (id: string) => {
	return useQuery({
		queryKey: queryKeys.clients.detail(id),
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
			queryClient.invalidateQueries({ queryKey: queryKeys.clients.lists() })
			queryClient.invalidateQueries({ queryKey: queryKeys.auditLogs.lists() })
		},
	})
}

export const useUpdateClient = () => {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: ({ id, values }: { id: string; values: ClientFormValues }) =>
			updateClientApi(id, formValuesToPayload(values)).then((res) => res.data),
		onSuccess: (_, { id }) => {
			queryClient.invalidateQueries({ queryKey: queryKeys.clients.lists() })
			queryClient.invalidateQueries({ queryKey: queryKeys.clients.detail(id) })
			queryClient.invalidateQueries({ queryKey: queryKeys.auditLogs.lists() })
		},
	})
}

export const useDeleteClient = () => {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: (id: string) => deleteClientApi(id).then((res) => res.data),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: queryKeys.clients.lists() })
			queryClient.invalidateQueries({ queryKey: queryKeys.auditLogs.lists() })
		},
	})
}

export const useClientPaymentSchedule = (clientId: string) => {
	return useQuery({
		queryKey: queryKeys.clients.paymentSchedule(clientId),
		queryFn: () =>
			getClientPaymentScheduleApi(clientId).then((res) => res.data),
		enabled: !!clientId,
	})
}
