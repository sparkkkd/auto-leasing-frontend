import api from '@/shared/api/axios'

import type { PaginatedResponse } from '@/shared/types'
import type {
	InvestorPaymentSchedules,
	OverdueInvestorPayment,
} from '../investor'
import type {
	CreateDealInput,
	DealDetails,
	DealListItem,
	DealQueryParams,
	DealsActiveParties,
	OverduePayment,
	UpdateDealInput,
} from './types'

export const getDealsApi = (params?: DealQueryParams) =>
	api.get<PaginatedResponse<DealListItem>>('/deals', { params })

export const getDealsActivePartiesApi = () =>
	api.get<DealsActiveParties>('/deals/active-parties')

export const getDealByIdApi = (id: string) =>
	api.get<DealDetails>(`/deals/${id}`)

export const createDealApi = (data: CreateDealInput) =>
	api.post<DealDetails>('/deals', data)

export const updateDealApi = (id: string, data: UpdateDealInput) =>
	api.patch<DealDetails>(`/deals/${id}`, data)

export const deleteDealApi = (id: string) => api.delete(`/deals/${id}`)

export const getOverduePaymentsApi = () =>
	api.get<OverduePayment[]>('/deals/overdue')

export const getInvestorOverduePaymentsApi = () =>
	api.get<OverdueInvestorPayment[]>('/deals/overdue-investor-payments')

export const getDealInvestorSchedulesApi = (dealId: string) =>
	api.get<InvestorPaymentSchedules[]>(`/deals/${dealId}/investor-schedules`)
