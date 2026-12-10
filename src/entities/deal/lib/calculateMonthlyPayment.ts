export const calculateMonthlyPayment = (
	clientTotalAmount: string | number | null | undefined,
	firstPayment: string | number | null | undefined,
	term: string | number | null | undefined,
): number => {
	const price = Number(clientTotalAmount) || 0
	const down = Number(firstPayment) || 0
	const months = Number(term) || 0

	if (months <= 0) return 0

	const remaining = Math.max(price - down, 0)
	return Math.round(remaining / months)
}
