export const calculateEndDate = (
	startDate: string | Date,
	termMonths: number,
): string => {
	const start = new Date(startDate)
	const end = new Date(start)

	end.setMonth(end.getMonth() + termMonths)

	const lastDayOfMonth = new Date(
		end.getFullYear(),
		end.getMonth() + 1,
		0,
	).getDate()
	if (end.getDate() > lastDayOfMonth) {
		end.setDate(lastDayOfMonth)
	}

	const year = end.getFullYear()
	const month = String(end.getMonth() + 1).padStart(2, '0')
	const day = String(end.getDate()).padStart(2, '0')

	return `${year}-${month}-${day}`
}
