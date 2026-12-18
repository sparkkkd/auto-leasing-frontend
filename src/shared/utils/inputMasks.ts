export const formatPhoneInput = (value: string): string => {
	const digits = value.replace(/\D/g, '')

	let phoneDigits = digits
	if (digits.length > 0 && (digits[0] === '7' || digits[0] === '8')) {
		phoneDigits = digits.slice(1)
	}

	phoneDigits = phoneDigits.slice(0, 10)

	if (phoneDigits.length === 0) return '+7'
	if (phoneDigits.length <= 3) return `+7 (${phoneDigits}`
	if (phoneDigits.length <= 6)
		return `+7 (${phoneDigits.slice(0, 3)}) ${phoneDigits.slice(3)}`
	if (phoneDigits.length <= 8)
		return `+7 (${phoneDigits.slice(0, 3)}) ${phoneDigits.slice(3, 6)}-${phoneDigits.slice(6)}`
	return `+7 (${phoneDigits.slice(0, 3)}) ${phoneDigits.slice(3, 6)}-${phoneDigits.slice(6, 8)}-${phoneDigits.slice(8, 10)}`
}

export const normalizePhone = (value: string): string => {
	const digits = value.replace(/\D/g, '')

	if (digits.length === 11 && (digits[0] === '7' || digits[0] === '8')) {
		return `+7${digits.slice(1)}`
	}

	if (digits.length === 10 && digits[0] !== '7' && digits[0] !== '8') {
		return `+7${digits}`
	}

	return value
}

export const formatPassportInput = (value: string): string => {
	const digits = value.replace(/\D/g, '')

	const limited = digits.slice(0, 10)

	if (limited.length <= 4) return limited
	return `${limited.slice(0, 4)} ${limited.slice(4)}`
}

export const normalizePassport = (value: string): string => {
	const digits = value.replace(/\D/g, '')

	if (digits.length === 10) {
		return `${digits.slice(0, 4)} ${digits.slice(4)}`
	}

	return value
}

export const formatDepartmentCodeInput = (value: string) => {
	const digits = value.replace(/\D/g, '').slice(0, 6)

	if (digits.length > 3) {
		return `${digits.slice(0, 3)}-${digits.slice(3)}`
	}

	return digits
}
