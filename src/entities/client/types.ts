import type { ClientFormValues } from '@/entities/client/schemas'
import type { DealStatus } from '@/entities/deal/types'
import type { DocumentInfo } from '../document'

export interface ClientListItem {
	id: string
	firstName: string
	lastName: string
	middleName: string | null
	phone: string
	deals: { status: DealStatus }[]
	cars: { make: string; model: string }[]
	_count: { deals: number; cars: number }
}

export interface ClientDetails {
	id: string
	firstName: string
	lastName: string
	middleName: string | null
	phone: string
	email: string | null
	passportData: string | null
	address: string | null
	comments: string | null
	notes: string[]
	createdAt: string
	updatedAt: string
	documents: DocumentInfo[]
	deals: ClientDeal[]
	cars: ClientCar[]
}

export interface ClientDeal {
	id: string
	contractNumber: string
	status: DealStatus
	startDate: string
	endDate: string
	term: number
	monthlyPayment: string | number
	car: {
		id: string
		make: string
		model: string
		year: number
		color: string | null
		licensePlate: string | null
	} | null
}

export interface ClientCar {
	id: string
	make: string
	model: string
	year: number
	color: string | null
	licensePlate: string | null
	vin: string | null
	equipment: string | null
}

export type CreateClientInput = Omit<
	ClientFormValues,
	'notes' | 'middleName' | 'email' | 'comments'
> & {
	notes: string[]
	middleName?: string
	email?: string
	comments?: string
}

export type UpdateClientInput = CreateClientInput

export type PaymentStatus = 'paid' | 'pending' | 'overdue'

export interface PaymentScheduleItem {
	month: number
	dueDate: string
	status: PaymentStatus
	paymentId?: string
	paidAt?: string
	amount?: number
}

export interface DealPaymentSchedule {
	dealId: string
	dealContractNumber: string
	dealStatus: DealStatus
	clientName: string
	monthlyPayment: number
	term: number
	startDate: string
	endDate: string
	payments: PaymentScheduleItem[]
}

export interface ClientPaymentSchedules {
	clientId: string
	clientName: string
	schedules: DealPaymentSchedule[]
}

export interface PaymentScheduleItem {
	id?: string
	month: number
	dueDate: string
	status: 'paid' | 'pending' | 'overdue'
	paymentId?: string
	paidAt?: string
	amount?: number
}

export type OverdueStatus = 'warning' | 'critical' | 'overdue'

export interface OverduePayment {
	dealId: string
	clientId: string
	clientName: string
	nextPaymentDate: string
	monthlyPayment: number
	status: OverdueStatus
	daysUntilDue: number
	currentMonth: number
}

export interface ClientsQueryParams {
	search?: string
	page?: number
	limit?: number
	hasActiveDeal?: string
	dateFrom?: string
	dateTo?: string
}
