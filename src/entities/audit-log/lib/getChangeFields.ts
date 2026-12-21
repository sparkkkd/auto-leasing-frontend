import type { AuditLogDetails, ChangeField } from '@/entities/audit-log/types'

export const getChangedFields = (log: AuditLogDetails): ChangeField[] => {
	const { action, changes } = log

	if (!changes) return []

	if (action === 'UPDATE' && changes.updated) {
		return Object.entries(changes.updated).map(([fieldName, change]) => {
			if (fieldName === 'investors' && Array.isArray(change)) {
				return {
					name: fieldName,
					before: change,
					after: change,
				}
			}

			const { old, new: newValue } = change as { old: unknown; new: unknown }
			return {
				name: fieldName,
				before: old ?? '—',
				after: newValue ?? '—',
			}
		})
	}

	if (action === 'CREATE' && changes.created) {
		return Object.entries(changes.created).map(([fieldName, value]) => ({
			name: fieldName,
			before: '—',
			after: value ?? '—',
		}))
	}

	if (action === 'DELETE' && changes.deleted) {
		return Object.entries(changes.deleted).map(([fieldName, value]) => ({
			name: fieldName,
			before: value ?? '—',
			after: '—',
		}))
	}

	if (action === 'LOGIN' && changes.login) {
		return [
			{ name: 'login', before: '—', after: changes.login.login },
			{ name: 'userId', before: '—', after: changes.login.userId },
		]
	}

	if (action === 'LOGOUT' && changes.logout) {
		return [
			{ name: 'login', before: '—', after: changes.logout.login },
			{ name: 'userId', before: '—', after: changes.logout.userId },
		]
	}

	if (
		(action === 'ACTIVATE' || action === 'DEACTIVATE') &&
		changes.activation
	) {
		return [
			{
				name: 'isActive',
				before: action === 'ACTIVATE' ? false : true,
				after: action === 'ACTIVATE' ? true : false,
			},
		]
	}

	return []
}
