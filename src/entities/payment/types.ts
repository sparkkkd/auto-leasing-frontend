import type { DocumentInfo } from '@/entities/document'
import type { InvestorType } from '@/entities/investor'

export type PaymentDirection = 'CLIENT_TO_COMPANY' | 'COMPANY_TO_INVESTOR'

export interface PaymentDealClient {
	id: string
	firstName: string
	lastName: string
	middleName: string | null
}

export interface PaymentInvestorInfo {
	id: string
	lastName: string
	firstName: string
	middleName: string
	type: InvestorType
}

export interface PaymentInvestorDetails extends PaymentInvestorInfo {
	contactPerson: string | null
	phone: string | null
	bankDetails: string | null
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
	dealInvestors: {
		investor: PaymentInvestorInfo
	}[]
	car: PaymentDealCar
}

export interface PaymentListItem {
	id: string
	direction: PaymentDirection
	amount: string | number
	paymentDate: string
	deal: {
		contractNumber: string
		client: {
			firstName: string
			lastName: string
		}
		car: {
			make: string
			model: string
			year: number
			licensePlate: string | null
			vin: string | null
		}
	}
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

export interface PaymentDetails {
	id: string
	direction: PaymentDirection
	amount: string | number
	paymentDate: string
	comments: string | null
	notes: string[]
	investorId: string | null
	createdAt: string
	updatedAt: string
	deal: {
		id: string
		contractNumber: string
		comments: string | null
		client: {
			id: string
			firstName: string
			lastName: string
			phone: string
		}
		car: {
			id: string
			make: string
			model: string
			year: number
			licensePlate: string | null
			vin: string | null
			purchasePrice: string | number
			sellingPrice: string | number
		}
		dealInvestors: {
			investor: {
				id: string
				lastName: string
				firstName: string
				middleName: string | null
				type: InvestorType
			}
		}[]
	}
	documents: Omit<DocumentInfo, 'expiresAt'>[]
}

export type CreatePaymentInput = {
	direction: 'CLIENT_TO_COMPANY' | 'COMPANY_TO_INVESTOR'
	amount: number
	paymentDate: string
	dealId: string
	investorId?: string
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
	investorId?: string
	direction?: PaymentDirection
}
