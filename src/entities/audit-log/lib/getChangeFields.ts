import type { AuditLogDetails, ChangeField } from '@/entities/audit-log/types'

export const getChangedFields = (log: AuditLogDetails): ChangeField[] => {
	const fields = new Set<string>()

	if (log.previousState) {
		Object.keys(log.previousState).forEach((k) => fields.add(k))
	}

	let newState: Record<string, unknown> = {}
	if (log.action === 'UPDATE' && log.changes?.updated) {
		newState = log.changes.updated
	} else if (log.action === 'CREATE' && log.changes?.created) {
		newState = log.changes.created
	}

	Object.keys(newState).forEach((k) => fields.add(k))

	return Array.from(fields).map((fieldName) => ({
		name: fieldName,
		before: log.previousState?.[fieldName] ?? '—',
		after: newState[fieldName] !== undefined ? newState[fieldName] : '—',
	}))
}
