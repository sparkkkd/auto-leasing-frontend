export interface DashboardStats {
	activeDeals: number
	carsInStock: number
	totalClients: number
	monthlyPayments: string
}

export interface RecentDeal {
	id: string
	contractNumber: string
	contractDate: string
	clientName: string
	carMake: string
	carModel: string
	carYear: number
	amount: string
	remainder: string
	status: string
}
