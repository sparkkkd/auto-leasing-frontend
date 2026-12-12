import type { CAR_STATUS_VALUES } from '@/entities/car/constants'
import type { DealStatus } from '@/entities/deal'
import type { DocumentInfo } from '@/entities/document'

export type CarStatus = (typeof CAR_STATUS_VALUES)[number]

export interface CarClient {
	id: string
	firstName: string
	lastName: string
	middleName: string | null
}

export interface CarDealListItem {
	id: string
	contractNumber: string
}

export interface CarExpense {
	id: string
	amount: string
	comments: string | null
	createdAt: string
	author: {
		id: string
		name: string
	} | null
}

export interface CarListItem {
	id: string
	make: string
	model: string
	year: number
	color: string | null
	equipment: string | null
	licensePlate: string | null
	vin: string | null
	purchasePrice: string | number
	sellingPrice: string | number
	status: CarStatus
	createdAt: string
	client: CarClient | null
	deals: CarDealListItem[]
	documents: DocumentInfo[]
}

export interface CarDealDetails extends CarDealListItem {
	startDate: string
	endDate: string
	term: number
	firstPayment: string | number
	monthlyPayment: string | number
	finalCarPrice: string | number
	clientTotalAmount: string | number
	investorTotalAmount: string | number
	status: DealStatus
	createdAt: string
}

export interface CarDetails extends CarListItem {
	showroom: string | null
	comments: string | null
	notes: string[]
	updatedAt: string
	clientId: string | null
	deals: CarDealDetails[]
	expenses: CarExpense[]
}

export type CreateCarInput = {
	make: string
	model: string
	year: number
	purchasePrice: number
	sellingPrice: number
	notes?: string[]
	vin?: string | null
	licensePlate?: string
	color?: string
	equipment?: string
	showroom?: string
	comments?: string
	clientId?: string
	status?: CarStatus
}

export type UpdateCarInput = Partial<CreateCarInput>

export interface CarQueryParams {
	page?: number
	limit?: number
	search?: string
	status?: CarStatus
}
