import type { DealStatus } from '@/entities/deal/types'
import type { DocumentInfo } from '@/entities/document'

export type InvestorType = 'INDIVIDUAL' | 'COMPANY' | 'BANK'

export interface InvestorDeal {
	id: string
	contractNumber: string
	status: DealStatus
}

export interface InvestorListItem {
	id: string
	name: string
	type: InvestorType
	contactPerson: string | null
	phone: string | null
	bankDetails: string | null
	comments: string | null
	documents: DocumentInfo[]
	createdAt: string
	_count: {
		deals: number
	}
}

export interface InvestorDetails extends InvestorListItem {
	email: string | null
	notes: string[]
	updatedAt: string
	deals: InvestorDeal[]
}

export type CreateInvestorInput = Omit<
	InvestorDetails,
	'id' | 'createdAt' | 'updatedAt' | 'deals' | '_count'
>

export type UpdateInvestorInput = Partial<CreateInvestorInput>

export interface InvestorQueryParams {
	page?: number
	limit?: number
	search?: string
	type?: InvestorType
}
