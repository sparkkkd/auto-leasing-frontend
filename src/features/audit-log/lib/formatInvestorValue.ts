import { formatCurrency } from '@/shared/utils'

export const formatInvestorValue = (key: string, val: string | number) => {
	if (key === 'investorMarkupPercent') {
		return `${val}%`
	}
	if (typeof val === 'number') {
		return formatCurrency(val)
	}
	return val
}
