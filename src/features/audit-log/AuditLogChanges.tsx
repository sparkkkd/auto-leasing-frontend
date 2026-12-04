import { Card } from '@/components/ui'
import { useEntityNamesByIds, type ChangeField } from '@/entities/audit-log'
import { AuditLogChangesCards } from '@/features/audit-log/AuditLogChangesCards'
import { AuditLogChangesTable } from '@/features/audit-log/AuditLogChangesTable'

interface AuditLogChangesProps {
	changedFields: ChangeField[]
}

export const AuditLogChanges = ({ changedFields }: AuditLogChangesProps) => {
	const idsByField: Record<string, string[]> = {}
	for (const field of changedFields) {
		const ids: string[] = []
		if (typeof field.before === 'string' && field.before !== '—')
			ids.push(field.before)
		if (typeof field.after === 'string' && field.after !== '—')
			ids.push(field.after)
		if (ids.length > 0) idsByField[field.name] = ids
	}

	const { data: entityNames } = useEntityNamesByIds(idsByField)

	if (changedFields.length === 0) {
		return (
			<Card padding='none' className='overflow-hidden'>
				<div className='p-4 border-b border-edge bg-wash/50'>
					<h2 className='text-lg font-semibold text-ink'>История изменений</h2>
				</div>
				<div className='p-8 text-center text-muted'>
					Нет данных об изменениях для этой записи.
				</div>
			</Card>
		)
	}

	return (
		<Card padding='none' className='overflow-hidden'>
			<div className='p-4  bg-wash/50'>
				<h2 className='text-lg font-semibold text-ink'>История изменений</h2>
			</div>

			{/* ДЕСКТОП: Таблица */}
			<AuditLogChangesTable
				className='hidden md:table'
				changedFields={changedFields}
				entityNames={entityNames}
			/>

			{/* МОБИЛКА: Карточки */}
			<AuditLogChangesCards
				className='md:hidden'
				changedFields={changedFields}
				entityNames={entityNames}
			/>
		</Card>
	)
}
