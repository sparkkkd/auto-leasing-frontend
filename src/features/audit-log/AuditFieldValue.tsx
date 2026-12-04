import { Link } from 'react-router-dom'

import { Badge } from '@/components/ui'
import { formatAuditValue } from '@/entities/audit-log'
import { routes } from '@/shared/routes'

interface AuditFieldValueProps {
	value: unknown
	fieldName: string
	entityNames?: Record<string, string> // <-- Добавили этот пропс
}

const ID_FIELD_ROUTES: Record<string, (id: string) => string> = {
	clientId: (id) => routes.clients.details(id),
	investorId: (id) => routes.investors.details(id),
	carId: (id) => routes.cars.details(id),
	dealId: (id) => routes.deals.details(id),
	paymentId: (id) => routes.payments.details(id),
	userId: (id) => `/users/${id}`,
}

export const AuditFieldValue = ({
	value,
	fieldName,
	entityNames,
}: AuditFieldValueProps) => {
	const routeBuilder = ID_FIELD_ROUTES[fieldName]

	if (
		routeBuilder &&
		typeof value === 'string' &&
		value !== '—' &&
		entityNames?.[value]
	) {
		return (
			<Link
				to={routeBuilder(value)}
				title={value}
				onClick={(e) => e.stopPropagation()}
			>
				<Badge
					variant='success'
					className='font-medium hover:opacity-70 transition-opacity duration-200'
				>
					{entityNames[value]}
				</Badge>
			</Link>
		)
	}

	if (routeBuilder && typeof value === 'string' && value !== '—') {
		return (
			<Link
				to={routeBuilder(value)}
				className='text-blue-600 hover:text-blue-800 hover:underline text-sm'
				onClick={(e) => e.stopPropagation()}
			>
				{value}
			</Link>
		)
	}

	return <>{formatAuditValue(value, fieldName)}</>
}
