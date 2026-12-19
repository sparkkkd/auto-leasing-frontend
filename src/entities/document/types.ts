export type DocumentType =
	| 'CLIENT_DOCUMENT'
	| 'INVESTOR_DOCUMENT'
	| 'CONTRACT_SCAN'
	| 'PAYMENT_RECEIPT'
	| 'PTS'
	| 'STS'
	| 'INSURANCE'
	| 'INVESTMENT_CONTRACT'
	| 'DCP'
	| 'OTHER'

export interface DocumentInfo {
	id: string
	originalName: string
	type?: DocumentType
	mimeType: string
	size: number
	createdAt: string
	expiresAt?: string | null
	comments?: string | null
}

export interface DocumentEntities {
	client: {
		id: string
		lastName: string
		firstName: string
		middleName: string
	} | null

	car: {
		id: string
		make: string
		model: string
		licensePlate: string | null
		vin: string | null
	} | null

	investor: {
		id: string
		name: string
	} | null

	payment: {
		id: string
		deal: { contractNumber: string }
	} | null

	deal: {
		id: string
		contractNumber: string
	} | null
}

export interface DocumentsList {
	id: string
	originalName: string
	type: DocumentType | null
	mimeType: string
	size: number
	createdAt: string
	comments: string | null

	car: {
		make: string
		model: string
		licensePlate: string | null
	} | null

	deal: {
		contractNumber: string
	} | null

	payment: {
		deal: {
			contractNumber: string
		}
	} | null

	client: {
		firstName: string
		lastName: string
		middleName: string | null
	} | null

	investor: {
		id: string
		firstName: string
		lastName: string
		middleName: string
	} | null
}

export interface DocumentListItem {
	id: string
	originalName: string
	type: DocumentType | null
	mimeType: string
	size: number
	createdAt: string
	updatedAt: string
	comments: string | null
	expiresAt: string | null
	fileName: string
	notes: string[]

	car: {
		id: string
		make: string
		model: string
		licensePlate: string | null
	} | null

	deal: {
		id: string
		contractNumber: string
	} | null

	payment: {
		id: string
		deal: {
			contractNumber: string
		}
	} | null

	client: {
		id: string
		firstName: string
		lastName: string
		middleName: string | null
	} | null

	investor: {
		id: string
		firstName: string
		lastName: string
		middleName: string
	} | null
}

export type InsuranceExpiryStatus = 'expired' | 'critical' | 'expiring'

export interface ExpiringInsurance {
	carId: string
	carName: string
	licensePlate?: string
	insuranceId: string
	expiresAt: string
	daysUntilExpiry: number
	status: InsuranceExpiryStatus
}

export type CreateDocumentInput = {
	type: string
	clientId?: string
	investorId?: string
	dealId?: string
	paymentId?: string
	carId?: string
	expiresAt?: string
	comments?: string
	notes: string[]
}

export type UpdateDocumentInput = Partial<CreateDocumentInput>

export type DocumentTemplateType = 'contract-client' | 'contract-investor'

export interface GenerateDocumentParams {
	dealId: string
	template: DocumentTemplateType
}

export interface DocumentQueryParams {
	page?: number
	limit?: number
	type?: DocumentType
	clientId?: string
	investorId?: string
	dealId?: string
	paymentId?: string
	carId?: string
}
