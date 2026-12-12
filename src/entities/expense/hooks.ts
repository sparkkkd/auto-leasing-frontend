import {
	keepPreviousData,
	useMutation,
	useQuery,
	useQueryClient,
} from '@tanstack/react-query'

import { queryKeys } from '@/shared/lib/queryKeys'
import { cleanEmptyStrings, normalizeNotes } from '@/shared/utils'
import {
	createExpenseApi,
	deleteExpenseApi,
	getExpenseByIdApi,
	getExpensesApi,
	updateExpenseApi,
} from './api'

import type { ExpenseFormValues } from '@/entities/expense/schemas'
import type { CreateExpenseInput, ExpensesQueryParams } from './types'

const formValuesToPayload = (values: ExpenseFormValues): CreateExpenseInput => {
	const cleaned = cleanEmptyStrings(values, ['comments', 'notes', 'carId'])
	return {
		...cleaned,
		amount: Number(values.amount),
		notes: normalizeNotes(values.notes),
	} as CreateExpenseInput
}

export const useExpenses = (params?: ExpensesQueryParams) => {
	return useQuery({
		queryKey: queryKeys.expenses.list(params),
		queryFn: () => getExpensesApi(params).then((res) => res.data),
		placeholderData: keepPreviousData,
	})
}

export const useExpenseById = (id: string) => {
	return useQuery({
		queryKey: queryKeys.expenses.detail(id),
		queryFn: () => getExpenseByIdApi(id).then((res) => res.data),
		enabled: !!id,
	})
}

export const useCreateExpense = () => {
	const queryClient = useQueryClient()
	return useMutation({
		mutationFn: (values: ExpenseFormValues) =>
			createExpenseApi(formValuesToPayload(values)).then((res) => res.data),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: queryKeys.expenses.lists() })
			queryClient.invalidateQueries({ queryKey: queryKeys.cars.lists() })
			queryClient.invalidateQueries({ queryKey: queryKeys.auditLogs.lists() })
		},
	})
}

export const useUpdateExpense = () => {
	const queryClient = useQueryClient()
	return useMutation({
		mutationFn: ({ id, values }: { id: string; values: ExpenseFormValues }) =>
			updateExpenseApi(id, formValuesToPayload(values)).then((res) => res.data),
		onSuccess: (_, { id }) => {
			queryClient.invalidateQueries({ queryKey: queryKeys.expenses.lists() })
			queryClient.invalidateQueries({ queryKey: queryKeys.expenses.detail(id) })
			queryClient.invalidateQueries({ queryKey: queryKeys.auditLogs.lists() })
		},
	})
}

export const useDeleteExpense = () => {
	const queryClient = useQueryClient()
	return useMutation({
		mutationFn: (id: string) => deleteExpenseApi(id).then((res) => res.data),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: queryKeys.expenses.lists() })
			queryClient.invalidateQueries({ queryKey: queryKeys.auditLogs.lists() })
		},
	})
}
