import { useNavigate, useParams } from 'react-router-dom'

import { BackButton } from '@/components/ui/BackButton'
import { BaseSkeleton } from '@/components/ui/BaseSkeleton'
import { useAuditLogById } from '@/entities/audit-log/hooks'
import { getChangedFields } from '@/entities/audit-log/lib/getChangeFields'
import { AuditLogChanges } from '@/features/audit-log/AuditLogChanges'
import { AuditLogHeader } from '@/features/audit-log/AuditLogHeader'
import { routes } from '@/shared/routes'
import { cn } from '@/shared/utils'

export const AuditLogDetailsPage = () => {
	const { id } = useParams<{ id: string }>()
	const navigate = useNavigate()

	const { data: log, isLoading, isError } = useAuditLogById(id || '')

	if (isLoading) {
		return (
			<div className='p-6 space-y-4'>
				<BaseSkeleton className='w-32 h-10' />
				<BaseSkeleton className='w-full h-64' />
			</div>
		)
	}

	if (isError || !log) {
		return (
			<div className='p-6 text-center text-muted'>
				<p>Запись не найдена или произошла ошибка.</p>
				<button
					onClick={() => navigate(routes.auditLogs.list)}
					className='mt-4 text-accent hover:underline'
				>
					Вернуться к журналу
				</button>
			</div>
		)
	}

	const changedFields = getChangedFields(log)

	return (
		<div>
			<BackButton onClick={() => navigate(routes.auditLogs.list)} />

			<div className={cn('flex flex-col gap-2')}>
				<AuditLogHeader log={log} />
				<AuditLogChanges changedFields={changedFields} />
			</div>
		</div>
	)
}
