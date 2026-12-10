export const normalizeNotes = (notes?: string): string[] => {
	if (!notes) return []
	return notes
		.split('\n')
		.map((n) => n.trim())
		.filter((n) => n.length > 0)
}

export const cleanEmptyStrings = <T extends Record<string, unknown>>(
	obj: T,
	keys: Array<keyof T>,
): Partial<T> => {
	const cleaned = { ...obj }
	for (const key of keys) {
		if (cleaned[key] === '') {
			delete cleaned[key]
		}
	}
	return cleaned as Partial<T>
}
