import { Card } from '@/components/ui'
import type { ChangeField } from '@/entities/audit-log'
import { AuditLogChangesCards } from '@/features/audit-log/AuditLogChangesCards'
import { AuditLogChangesTable } from '@/features/audit-log/AuditLogChangesTable'

interface AuditLogChangesProps {
	changedFields: ChangeField[]
}

export const AuditLogChanges = ({ changedFields }: AuditLogChangesProps) => {
	if (changedFields.length === 0) {
		return (
			<Card padding='none' className='overflow-hidden'>
				<div className='p-4 border-b border-edge bg-wash/50'>
					<h2 className='text-lg font-semibold text-ink'>История изменений</h2>
				</div>
				<div className='p-8 text-center text-muted'>
					Нет данных об изменениях для этой записi.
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
			/>

			{/* МОБИЛКА: Карточки */}
			<AuditLogChangesCards
				className='md:hidden'
				changedFields={changedFields}
			/>
		</Card>
	)
}
