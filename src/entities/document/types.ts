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

export type DocumentsList = DocumentInfo[]

export interface DocumentListItem extends DocumentInfo {
	storagePath: string
	fileName: string
	clientId: string | null
	investorId: string | null
	dealId: string | null
	paymentId: string | null
	carId: string | null

	car: {
		id: string
		make: string
		model: string
		licensePlate: string | null
		vin: string | null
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

export type CreateDocumentInput = Omit<
	DocumentListItem,
	'id' | 'createdAt' | 'updatedAt'
>
export type UpdateDocumentInput = Partial<CreateDocumentInput>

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
