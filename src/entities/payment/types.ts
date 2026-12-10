import type { DocumentInfo } from '@/entities/document'
import type { InvestorType } from '@/entities/investor'

export type PaymentDirection = 'CLIENT_TO_COMPANY' | 'COMPANY_TO_INVESTOR'

export interface PaymentDealClient {
	id: string
	firstName: string
	lastName: string
	middleName: string | null
}

export interface PaymentDealInvestor {
	id: string
	name: string
	type: InvestorType
}

export interface PaymentDealCar {
	id: string
	make: string
	model: string
	year: number
	color: string | null
	licensePlate: string | null
	vin: string | null
}

export interface PaymentDealListItem {
	id: string
	contractNumber: string
	client: PaymentDealClient
	investor: PaymentDealInvestor
	car: PaymentDealCar
}

export interface PaymentListItem {
	id: string
	direction: PaymentDirection
	amount: string | number
	paymentDate: string
	comments: string | null
	createdAt: string
	deal: PaymentDealListItem
}

export interface PaymentDealDetails extends PaymentDealListItem {
	comments: string | null
	client: PaymentDealClient & {
		phone: string
		email: string | null
		comments: string | null
	}
	car: PaymentDealCar & {
		equipment: string | null
		showroom: string | null
		purchasePrice: string | number
		sellingPrice: string | number
	}
}

export interface PaymentDetails extends PaymentListItem {
	notes: string[]
	updatedAt: string
	deal: PaymentDealDetails
	documents: Omit<DocumentInfo, 'expiresAt'>[]
}

export type CreatePaymentInput = {
	direction: 'CLIENT_TO_COMPANY' | 'COMPANY_TO_INVESTOR'
	amount: number
	paymentDate: string
	dealId: string
	comments?: string
	notes?: string[]
}

export type UpdatePaymentInput = Partial<CreatePaymentInput>

export interface PaymentQueryParams {
	page?: number
	limit?: number
	dateFrom?: string
	dateTo?: string
	dealId?: string
	direction?: PaymentDirection
}
