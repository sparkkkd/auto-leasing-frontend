import { Link } from 'react-router-dom'

import { Badge } from '@/components/ui'
import { formatAuditValue } from '@/entities/audit-log'
import { routes } from '@/shared/routes'
import { formatCurrency } from '@/shared/utils'

interface AuditFieldValueProps {
	value: unknown
	fieldName: string
	entityNames?: Record<string, string>
	isOldValue?: boolean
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
	isOldValue,
}: AuditFieldValueProps) => {
	if (fieldName === 'investors' && Array.isArray(value)) {
		console.log({ fieldName, value })

		return (
			<div className='space-y-1'>
				{value.map((item, index) => {
					if (item && typeof item === 'object' && 'investorId' in item) {
						const investorId = item.investorId as string
						const amount = item.amount as number
						const investorName = entityNames?.[investorId] || investorId

						return (
							<div key={index} className='flex items-center gap-2'>
								<Link
									to={routes.investors.details(investorId)}
									title={investorId}
									onClick={(e) => e.stopPropagation()}
								>
									<Badge
										variant={isOldValue ? 'warning' : 'success'}
										className='font-medium hover:opacity-70 transition-opacity duration-200'
									>
										{investorName}
									</Badge>
								</Link>
								<span className='text-sm text-muted'>
									({formatCurrency(amount)})
								</span>
							</div>
						)
					}
					return null
				})}
			</div>
		)
	}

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
