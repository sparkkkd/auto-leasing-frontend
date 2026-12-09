import { formatDate } from '@/shared/utils'

import type { BadgeVariant } from '@/components/ui'

export const getExpiryStatus = (
	expiresAt: string | null | undefined,
): { label: string; variant: BadgeVariant } | null => {
	if (!expiresAt) return null

	const now = new Date()
	now.setHours(0, 0, 0, 0)
	const expires = new Date(expiresAt)
	const daysLeft = Math.floor(
		(expires.getTime() - now.getTime()) / (1000 * 60 * 60 * 24),
	)

	if (daysLeft < 0) {
		return {
			label: `Истекла (${Math.abs(daysLeft)} дн. назад)`,
			variant: 'danger' as const,
		}
	}
	if (daysLeft <= 7) {
		return {
			label: `Истекает через ${daysLeft} дн.`,
			variant: 'warning' as const,
		}
	}
	return {
		label: `Действует до ${formatDate(expiresAt)}`,
		variant: 'success' as const,
	}
}

export const getFileIcon = (mimeType: string) => {
	if (mimeType.startsWith('image/')) return '🖼️'
	if (mimeType === 'application/pdf') return '📄'
	return '📎'
}
