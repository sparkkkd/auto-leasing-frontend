import type { CAR_STATUS_VALUES } from '@/entities/car/constants'
import type { DealStatus } from '@/entities/deal'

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
}

type CarBaseFields = Omit<
	CarDetails,
	| 'id'
	| 'createdAt'
	| 'updatedAt'
	| 'client'
	| 'clientId'
	| 'deals'
	| 'purchasePrice'
	| 'sellingPrice'
>

export type CreateCarInput = CarBaseFields & {
	purchasePrice: number
	sellingPrice: number
	vin: string | null
	licensePlate: string | null
	color: string | null
	equipment: string | null
	showroom: string | null
	comments: string | null
}

export type UpdateCarInput = Partial<CreateCarInput>

export interface CarQueryParams {
	page?: number
	limit?: number
	search?: string
	status?: CarStatus
}

export interface CarInsurance {
	id: string
	fileName: string
	originalName: string
	mimeType: string
	size: number
	storagePath: string
	type: string
	expiresAt: string | null
	comments: string | null
	notes: string[]
	isExpired: boolean
	isExpiringSoon: boolean
}
