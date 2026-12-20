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
	investor: {
		id: string
		lastName: string
		firstName: string
		middleName: string
	}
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
	finalCarPrice: string | number
	status: DealStatus

	client: {
		firstName: string
		lastName: string
	}

	car: {
		make: string
		model: string
		vin: string | null
		licensePlate: string | null
	}

	dealInvestors: DealInvestor[]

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
	investorId: string | null
}

export interface DealInvestorDetails {
	id: string
	investorTotalAmount: string | number
	investorFirstPaymentDate: string | null
	investorMarkupPercent: string | number
	investorMarkup: string | number
	investorTotalReturn: string | number
	investorMonthlyPayment: string | number
	paid: number
	remaining: number

	investor: {
		id: string
		lastName: string
		firstName: string
		middleName: string | null
		type: InvestorType
		contactPerson: string | null
		phone: string | null
	}
}

export interface DealDetails {
	id: string
	contractNumber: string
	startDate: string
	endDate: string
	term: number
	firstPayment: string | number
	monthlyPayment: string | number
	finalCarPrice: string | number
	clientTotalAmount: string | number
	status: DealStatus
	comments: string | null
	notes: string[]
	contractScanId: string | null
	investorContractScanId: string | null
	clientId: string | null
	carId: string | null
	createdAt: string
	updatedAt: string

	client: {
		id: string
		firstName: string
		lastName: string
		middleName: string | null
		phone: string
		passportData: string | null
		address: string | null
		comments: string | null
	}

	car: {
		id: string
		make: string
		model: string
		year: number
		vin: string | null
		licensePlate: string | null
		color: string | null
		equipment: string | null
		showroom: string | null
		purchasePrice: string | number
		sellingPrice: string | number
	}

	dealInvestors: DealInvestorDetails[]
	payments: DealPayment[]
	documents: DocumentInfo[]
	contractScan: Omit<DocumentInfo, 'type' | 'expiresAt' | 'comments'> | null
	investorContractScan: Omit<
		DocumentInfo,
		'type' | 'expiresAt' | 'comments'
	> | null

	clientRemaining: number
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
	investors: {
		investorId: string
		investorTotalAmount: number
		investorFirstPaymentDate?: string
		investorMarkupPercent: number
		investorMarkup: number
		investorTotalReturn: number
		investorMonthlyPayment: number
	}[]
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

	investors: {
		id: string
		lastName: string
		firstName: string
		middleName: string
	}[]
}

export interface DealQueryParams {
	page?: number
	limit?: number
	search?: string
	status?: DealStatus
	clientId?: string
	investorId?: string
}
