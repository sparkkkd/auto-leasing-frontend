import { Link } from 'react-router-dom'

import { Badge, Card, Spinner } from '@/components/ui'
import type { CarInsurance } from '@/entities/car/types'
import { formatDate } from '@/shared/utils'

interface CarDetailsInsuranceProps {
	insurance?: CarInsurance
	carId: string
}

export const CarDetailsInsurance = ({
	insurance,
	carId,
}: CarDetailsInsuranceProps) => {
	if (!insurance) {
		return (
			<Card className='p-4 md:p-6'>
				<div className='flex items-center justify-between'>
					<h2 className='text-lg font-semibold'>Страховка</h2>
					<Spinner className='w-4 h-4' />
				</div>
			</Card>
		)
	}

	// Логика определения статуса (подстрой под свои даты)
	const getInsuranceStatus = () => {
		if (!insurance.expiresAt)
			return { label: 'Не оформлена', variant: 'default' as const }

		const now = new Date()
		const expires = new Date(insurance.expiresAt)
		const daysLeft = Math.floor(
			(expires.getTime() - now.getTime()) / (1000 * 60 * 60 * 24),
		)

		if (daysLeft < 0) return { label: 'Истекла', variant: 'danger' as const }
		if (daysLeft <= 30)
			return {
				label: `Истекает через ${daysLeft} дн.`,
				variant: 'warning' as const,
			}
		return { label: 'Действует', variant: 'success' as const }
	}

	const status = getInsuranceStatus()

	return (
		<Card>
			<div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4'>
				<div>
					<h2 className='text-lg font-semibold text-ink mb-2'>Страховка</h2>
					<div className='space-y-1 text-sm'>
						<div>
							<span className='font-medium text-ink'>Статус:</span>{' '}
							<Badge variant={status.variant} className='ml-1'>
								{status.label}
							</Badge>
						</div>
						{insurance.expiresAt && (
							<div>
								<span className='font-medium text-ink'>Действует до:</span>{' '}
								{formatDate(insurance.expiresAt)}
							</div>
						)}
						{insurance.fileName && (
							<div>
								<span className='font-medium text-ink'>Документ:</span>{' '}
								<Link
									to={`/documents/${insurance.id}`}
									className='text-accent hover:underline'
								>
									{insurance.fileName}
								</Link>
							</div>
						)}
					</div>
				</div>
			</div>
		</Card>
	)
}
