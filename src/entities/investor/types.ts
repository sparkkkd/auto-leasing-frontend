import type { DealStatus } from '@/entities/deal/types'
import type { DocumentInfo } from '@/entities/document'
import type { InvestorFormValues } from '@/entities/investor/schemas'

export type InvestorType = 'INDIVIDUAL' | 'COMPANY' | 'BANK'

export interface InvestorListItem {
	id: string
	lastName: string
	firstName: string
	middleName: string
	type: InvestorType
	contactPerson: string | null
	phone: string | null
	bankDetails: string | null
	comments: string | null
	documents: DocumentInfo[]
	createdAt: string

	dealInvestors: {
		deal: {
			status: DealStatus
		}
	}[]

	_count: {
		dealInvestors: number
	}
}

export interface InvestorDetails {
	id: string
	lastName: string
	firstName: string
	middleName: string
	type: InvestorType
	contactPerson: string | null
	phone: string | null
	email: string | null
	bankDetails: string | null
	birthDate: string
	address: string
	passportData: string
	passportIssuer: string
	passportIssueDate: string
	passportCode: string
	comments: string | null
	notes: string[]
	createdAt: string
	updatedAt: string
	documents: DocumentInfo[]
	dealInvestors: InvestorDeal[]
}

export interface InvestorDeal {
	investorTotalAmount: string | number
	investorFirstPaymentDate: string | null
	deal: {
		id: string
		contractNumber: string
		status: DealStatus
	}
}

export type CreateInvestorInput = Omit<
	InvestorFormValues,
	'notes' | 'phone' | 'email' | 'contactPerson' | 'bankDetails' | 'comments'
> & {
	notes?: string[]
	phone?: string
	email?: string
	contactPerson?: string
	bankDetails?: string
	comments?: string
}

export type UpdateInvestorInput = Partial<CreateInvestorInput>

export interface InvestorPaymentScheduleItem {
	id: string
	month: number
	dueDate: string
	status: 'paid' | 'pending' | 'overdue'
	paymentId?: string
	paidAt?: string
	amount: number
}

export interface InvestorPaymentScheduleItem {
	id: string
	month: number
	dueDate: string
	status: 'paid' | 'pending' | 'overdue'
	paymentId?: string
	paidAt?: string
	amount: number
}

export interface InvestorDealPaymentSchedule {
	dealId: string
	dealStatus: DealStatus
	dealContractNumber: string
	investorName: string
	monthlyPayment: number
	term: number
	startDate: string
	endDate: string
	payments: InvestorPaymentScheduleItem[]
}

export interface InvestorPaymentSchedules {
	investorId: string
	investorName: string
	schedules: InvestorDealPaymentSchedule[]
}

export interface OverdueInvestorPayment {
	dealId: string
	dealContractNumber: string
	investorId: string
	investorName: string
	investorContactPerson?: string
	investorPhone?: string
	nextPaymentDate: string
	monthlyPayment: number
	status: 'warning' | 'critical' | 'overdue'
	daysUntilDue: number
	currentMonth: number
}

export interface InvestorQueryParams {
	page?: number
	limit?: number
	search?: string
	type?: InvestorType
}
