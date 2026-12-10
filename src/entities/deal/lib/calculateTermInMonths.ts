export const calculateTermInMonths = (
	startDate: string | null | undefined,
	endDate: string | null | undefined,
): number => {
	if (!startDate || !endDate) return 0

	const start = new Date(startDate)
	const end = new Date(endDate)

	if (isNaN(start.getTime()) || isNaN(end.getTime())) return 0
	if (end <= start) return 0

	let months =
		(end.getFullYear() - start.getFullYear()) * 12 +
		(end.getMonth() - start.getMonth())

	if (end.getDate() < start.getDate()) {
		months -= 1
	}

	const anchor = new Date(start)
	anchor.setMonth(start.getMonth() + months)

	if (end > anchor) {
		months += 1
	}

	return Math.max(months, 1)
}
