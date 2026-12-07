import type { BadgeVariant } from '@/components/ui'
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
	type: string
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
	comments: string | null
}

export interface DealDetails extends Omit<
	DealListItem,
	'client' | 'investor' | 'car'
> {
	firstPayment: string | number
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

export type CreateDealInput = Omit<
	DealDetails,
	| 'id'
	| 'createdAt'
	| 'updatedAt'
	| 'client'
	| 'car'
	| 'investor'
	| 'payments'
	| 'clientRemaining'
	| 'investorRemaining'
	| 'clientPaid'
	| 'investorPaid'
>

export type UpdateDealInput = Partial<CreateDealInput>

export interface DealQueryParams {
	page?: number
	limit?: number
	search?: string
	status?: DealStatus
	clientId?: string
	investorId?: string
}

export type OverdueVariant = 'warning' | 'critical' | 'overdue'

export interface OverdueStatusConfigMeta {
	label: 'Внимание' | 'Критично' | 'Просрочено'
	variant: BadgeVariant
	desc: (days: number) => string
}

export type PaymentStatusVariant = 'success' | 'default' | 'danger'
