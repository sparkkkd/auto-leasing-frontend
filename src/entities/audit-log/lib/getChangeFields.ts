import type { AuditLogDetails, ChangeField } from '@/entities/audit-log/types'

export const getChangedFields = (log: AuditLogDetails): ChangeField[] => {
	let newState: Record<string, unknown> = {}
	if (log.action === 'UPDATE' && log.changes?.updated) {
		newState = log.changes.updated
	} else if (log.action === 'CREATE' && log.changes?.created) {
		newState = log.changes.created
	} else if (log.action === 'DELETE' && log.changes?.deleted) {
		newState = log.changes.deleted
	}

	if (Object.keys(newState).length === 0) {
		return []
	}

	return Object.keys(newState).map((fieldName) => {
		const before = log.previousState?.[fieldName]
		const after = newState[fieldName]

		return {
			name: fieldName,
			before: before !== null && before !== undefined ? before : '—',
			after: after !== null && after !== undefined ? after : '—',
		}
	})
}
