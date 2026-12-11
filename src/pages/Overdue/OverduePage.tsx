import { useNavigate } from 'react-router-dom'

import { useOverduePayments } from '@/entities/deal/hooks'
import { useMediaQuery } from '@/shared/hooks'
import { cn } from '@/shared/utils'

import { Badge, Card } from '@/components/ui'
import { OverdueCards } from '@/features/overdue/OverdueCards'
import { OverdueCardSkeleton } from '@/features/overdue/OverdueCardSkeleton'
import { OverdueTable } from '@/features/overdue/OverdueTable'
import { OverdueTableSkeleton } from '@/features/overdue/OverdueTableSkeleton'

export const OverduePage = () => {
	const isMobile = useMediaQuery('(max-width: 768px)')

	const navigate = useNavigate()
	const { data: overduePayments, isLoading } = useOverduePayments()

	const hasOverdue = overduePayments && overduePayments.length > 0

	const criticalCount =
		overduePayments?.filter(
			(p) => p.status === 'overdue' || p.status === 'critical',
		).length || 0

	return (
		<div>
			<div
				className={cn(
					'flex flex-col items-start gap-y-1 ',
					'sm:flex-row sm:items-center sm:gap-x-2 sm:gap-y-0',
					'lg:justify-between',
				)}
			>
				<h1 className='ml-1 text-2xl font-semibold'>Контроль платежей</h1>
				{hasOverdue && (
					<Badge
						variant={criticalCount > 0 ? 'danger' : 'warning'}
						className={cn(
							'px-2 py-0.5 border translate-y-[3px]',
							'lg:translate-y-[3.4px]',
						)}
					>
						{criticalCount > 0 ? 'Требуют внимания' : 'Скоро платеж'}
					</Badge>
				)}
			</div>

			<Card padding='none' className='mt-4' isClean={isMobile}>
				{isLoading ? (
					<>
						<div className='flex flex-col gap-y-4 md:hidden'>
							{Array.from({ length: 4 }, (_, i) => (
								<OverdueCardSkeleton key={i} />
							))}
						</div>

						<OverdueTableSkeleton className='hidden md:table' />
					</>
				) : !hasOverdue ? (
					<div className='p-12 text-center'>
						<div className='text-4xl mb-3'>🎉</div>
						<h3 className='text-lg font-semibold mb-1'>Просрочек нет</h3>
						<p className='text-sm text-muted'>
							Все клиенты платят вовремя. Отличная работа!
						</p>
					</div>
				) : (
					<>
						<OverdueTable
							className='hidden md:table'
							payments={overduePayments}
							onClick={navigate}
						/>
						<OverdueCards
							isLoading={isLoading}
							payments={overduePayments}
							onClick={navigate}
						/>
					</>
				)}
			</Card>
		</div>
	)
}
