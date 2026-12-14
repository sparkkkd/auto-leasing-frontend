import { useExpiringInsurance } from '@/entities/document/hooks'
import { INSURANCE_STATUS_CONFIG } from '@/shared/constants/configs'
import { routes } from '@/shared/routes'
import { cn, formatDate } from '@/shared/utils'

import { Badge, Card } from '@/components/ui'

import type { ExpiringInsurance } from '@/entities/document/types'

const DAYS_THRESHOLD = 14

interface InsuranceExpiryWidgetProps {
	onClick: (path: string) => void
	className?: string
}

export const InsuranceExpiryWidget = ({
	onClick,
	className,
}: InsuranceExpiryWidgetProps) => {
	const { data: insurances, isLoading } = useExpiringInsurance(DAYS_THRESHOLD)

	if (isLoading) {
		return (
			<Card className={cn('flex flex-col', className)}>
				<div className='p-4 border-b border-edge'>
					<h2 className='text-lg font-semibold'>Истекающие страховки</h2>
				</div>
				<div className='p-4 space-y-2'>
					<div className='h-4 bg-wash rounded animate-pulse' />
					<div className='h-4 bg-wash rounded animate-pulse w-3/4' />
					<div className='h-4 bg-wash rounded animate-pulse w-1/2' />
				</div>
			</Card>
		)
	}

	if (!insurances || insurances.length === 0) {
		return (
			<Card className={cn('flex flex-col', className)} padding='sm'>
				<div className='p-4 pt-0 border-b border-edge'>
					<h2 className='text-lg font-semibold'>Истекающие страховки</h2>
				</div>
				<div className='p-4 pb-2 text-center'>
					<div className='text-xl md:text-3xl mb-2'>✅</div>
					<p className='text-sm text-muted'>Все страховки актуальны</p>
				</div>
			</Card>
		)
	}

	return (
		<Card padding='none' className={cn('flex flex-col', className)}>
			<div className='p-4 border-b border-edge'>
				<div className='flex items-center justify-between'>
					<h2 className='text-lg font-semibold'>Истекающие страховки</h2>
					<Badge variant='warning'>{insurances.length}</Badge>
				</div>
			</div>

			<div className='divide-y divide-edge'>
				{insurances.map((insurance) => (
					<InsuranceExpiryItem
						key={insurance.insuranceId}
						insurance={insurance}
						onClick={onClick}
					/>
				))}
			</div>
		</Card>
	)
}

interface InsuranceExpiryItemProps {
	insurance: ExpiringInsurance
	onClick: (id: string) => void
}

const InsuranceExpiryItem = ({
	insurance,
	onClick,
}: InsuranceExpiryItemProps) => {
	const config = INSURANCE_STATUS_CONFIG[insurance.status]

	const renderExpiryText = () => {
		if (insurance.daysUntilExpiry < 0) {
			return `Просрочена на ${Math.abs(insurance.daysUntilExpiry)} дн.`
		}
		if (insurance.daysUntilExpiry === 0) {
			return 'Истекает сегодня'
		}
		return `Осталось ${insurance.daysUntilExpiry} дн.`
	}

	return (
		<div
			className='p-4 hover:bg-wash/50 transition-colors cursor-pointer'
			onClick={() => onClick(routes.cars.details(insurance.carId))}
		>
			<div className='flex items-start justify-between gap-3 mb-2'>
				<div className='min-w-0 flex-1'>
					<div className='text-sm font-medium truncate'>
						{insurance.carName}
					</div>
					{insurance.licensePlate && (
						<div className='text-xs text-muted mt-0.5 font-mono'>
							{insurance.licensePlate}
						</div>
					)}
				</div>
				<Badge variant={config.variant} className='shrink-0 text-[10px]'>
					{config.label}
				</Badge>
			</div>

			<div className='flex items-center justify-between text-xs'>
				<span className='text-muted'>До {formatDate(insurance.expiresAt)}</span>
				<span
					className={cn(
						'font-medium',
						insurance.daysUntilExpiry < 0
							? 'text-red-600'
							: insurance.daysUntilExpiry <= 1
								? 'text-orange-600'
								: 'text-muted',
					)}
				>
					{renderExpiryText()}
				</span>
			</div>
		</div>
	)
}
