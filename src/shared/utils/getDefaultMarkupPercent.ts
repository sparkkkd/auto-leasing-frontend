export const getDefaultMarkupPercent = (term: number): number => {
	if (term < 18) return 20
	if (term < 24) return 30
	return 48.8
}
