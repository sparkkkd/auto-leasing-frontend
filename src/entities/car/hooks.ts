import {
	keepPreviousData,
	useMutation,
	useQuery,
	useQueryClient,
} from '@tanstack/react-query'

import { queryKeys } from '@/shared/lib/queryKeys'
import { cleanEmptyStrings, normalizeNotes } from '@/shared/utils'
import {
	createCarApi,
	deleteCarApi,
	getCarByIdApi,
	getCarsApi,
	updateCarApi,
} from './api'

import type { CarFormValues } from '@/entities/car/schemas'
import type { CarQueryParams, CreateCarInput } from './types'

const formValuesToPayload = (values: CarFormValues): CreateCarInput => {
	const cleaned = cleanEmptyStrings(values, [
		'vin',
		'licensePlate',
		'color',
		'equipment',
		'showroom',
		'comments',
		'notes',
		'clientId',
		'status',
	])
	return {
		...cleaned,
		notes: normalizeNotes(values.notes),
		year: Number(values.year),
		purchasePrice: Number(values.purchasePrice),
		sellingPrice: Number(values.sellingPrice),
	} as CreateCarInput
}

export const useCars = (params?: CarQueryParams) => {
	return useQuery({
		queryKey: queryKeys.cars.list(params),
		queryFn: () => getCarsApi(params).then((res) => res.data),
		placeholderData: keepPreviousData,
	})
}

export const useCarById = (id: string) => {
	return useQuery({
		queryKey: queryKeys.cars.detail(id),
		queryFn: () => getCarByIdApi(id).then((res) => res.data),
		enabled: !!id,
	})
}

export const useCreateCar = () => {
	const queryClient = useQueryClient()
	return useMutation({
		mutationFn: (values: CarFormValues) =>
			createCarApi(formValuesToPayload(values)).then((res) => res.data),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: queryKeys.cars.lists() })
			queryClient.invalidateQueries({ queryKey: queryKeys.auditLogs.lists() })
		},
	})
}

export const useUpdateCar = () => {
	const queryClient = useQueryClient()
	return useMutation({
		mutationFn: ({ id, values }: { id: string; values: CarFormValues }) =>
			updateCarApi(id, formValuesToPayload(values)).then((res) => res.data),
		onSuccess: (_, { id }) => {
			queryClient.invalidateQueries({ queryKey: queryKeys.cars.lists() })
			queryClient.invalidateQueries({ queryKey: queryKeys.cars.detail(id) })
			queryClient.invalidateQueries({ queryKey: queryKeys.auditLogs.lists() })
		},
	})
}

export const useDeleteCar = () => {
	const queryClient = useQueryClient()
	return useMutation({
		mutationFn: (id: string) => deleteCarApi(id).then((res) => res.data),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: queryKeys.cars.lists() })
			queryClient.invalidateQueries({ queryKey: queryKeys.auditLogs.lists() })
		},
	})
}
