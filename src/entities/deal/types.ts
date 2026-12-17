import type { DocumentInfo } from '@/entities/document'
import type { InvestorType } from '@/entities/investor'
import type { PaymentDirection } from '@/entities/payment'

export type DealStatus =
	| 'DRAFT'
	| 'ACTIVE'
	| 'COMPLETED'
	| 'CANCELLED'
	| 'TERMINATED'

export interface DealClient {
	id: string
	firstName: string
	lastName: string
	phone: string
}

export interface DealInvestor {
	id: string
	name: string
	type: InvestorType
}

export interface DealCar {
	id: string
	make: string
	model: string
	year: number
	vin: string | null
	licensePlate: string | null
}

export interface DealListItem {
	id: string
	contractNumber: string
	startDate: string
	endDate: string
	term: number
	monthlyPayment: string | number
	finalCarPrice: string | number
	clientTotalAmount: string | number
	investorTotalAmount: string | number
	status: DealStatus
	createdAt: string
	client: DealClient
	investor: DealInvestor
	car: DealCar
	_count: {
		payments: number
	}
}

export interface DealPayment {
	id: string
	direction: PaymentDirection
	amount: string | number
	paymentDate: string
	createdAt: string
	comments: string | null
	documents: Omit<DocumentInfo, 'expiresAt'>[]
}

export interface DealDetails extends Omit<
	DealListItem,
	'client' | 'investor' | 'car'
> {
	firstPayment: string | number
	investorFirstPaymentDate?: string
	status: DealStatus
	comments: string | null
	notes: string[]
	contractScanId: string | null
	investorContractScanId: string | null
	updatedAt: string

	client: DealClient & {
		middleName: string | null
		passportData: string
		address: string
		comments: string | null
	}
	car: DealCar & {
		color: string | null
		equipment: string | null
		showroom: string | null
		purchasePrice: string | number
		sellingPrice: string | number
	}
	investor: DealInvestor & {
		contactPerson: string | null
		phone: string | null
		bankDetails: string | null
		comments: string | null
	}

	payments: DealPayment[]
	documents: DocumentInfo[]
	contractScan: Omit<DocumentInfo, 'type' | 'expiresAt' | 'comments'>
	investorContractScan: Omit<DocumentInfo, 'type' | 'expiresAt' | 'comments'>

	clientRemaining: number
	investorRemaining: number
	clientPaid: number
	investorPaid: number
}

export interface OverduePayment {
	dealId: string
	dealContractNumber: string
	clientId: string
	clientName: string
	clientPhone: string
	nextPaymentDate: string
	monthlyPayment: number
	status: 'warning' | 'critical' | 'overdue'
	daysUntilDue: number
	currentMonth: number
}

export type CreateDealInput = {
	contractNumber: string
	startDate: string
	endDate: string
	term: number
	firstPayment: number
	monthlyPayment: number
	finalCarPrice: number
	clientTotalAmount: number
	investorTotalAmount: number
	status?: 'DRAFT' | 'ACTIVE' | 'COMPLETED' | 'CANCELLED' | 'TERMINATED'
	clientId: string
	investorId: string
	carId: string
	contractScanId?: string
	investorContractScanId?: string
	comments?: string
	notes?: string[]
	investorFirstPaymentDate?: string
}

export type UpdateDealInput = Omit<CreateDealInput, 'clientId' | 'carId'>

export interface DealsActiveParties {
	clients: {
		id: string
		lastName: string
		firstName: string
		middleName: string
	}[]

	investors: { id: string; name: string }[]
}

export interface DealQueryParams {
	page?: number
	limit?: number
	search?: string
	status?: DealStatus
	clientId?: string
	investorId?: string
}
