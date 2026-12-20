import { Card } from '@/components/ui'
import type { DealDetails } from '@/entities/deal/types'
import { cn, formatCurrency, formatFullName } from '@/shared/utils'

interface DealDetailsFinanceProps {
	deal: DealDetails
}

export const DealDetailsFinance = ({ deal }: DealDetailsFinanceProps) => {
	const isAlone = deal.dealInvestors.length === 1

	return (
		<Card className='p-4 md:p-6'>
			<h2 className='text-lg font-semibold mb-4'>Финансовые показатели</h2>

			<div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
				<div className='p-4 bg-wash/30 rounded-lg border border-edge'>
					<h3 className='text-sm font-semibold text-muted uppercase tracking-wider mb-3'>
						Клиент
					</h3>
					<div className='space-y-2'>
						<div className='flex justify-between'>
							<span className='text-sm text-muted'>Общая сумма машины:</span>
							<span className='text-sm font-medium'>
								{formatCurrency(deal.finalCarPrice)}
							</span>
						</div>

						<div className='flex justify-between'>
							<span className='text-sm text-muted'>
								Общая сумма (с учетом взноса):
							</span>
							<span className='text-sm font-medium'>
								{formatCurrency(deal.clientTotalAmount)}
							</span>
						</div>

						<div className='flex justify-between'>
							<span className='text-sm text-muted'>Оплачено:</span>
							<span className='text-sm font-medium text-green-600'>
								{formatCurrency(deal.clientPaid)}
							</span>
						</div>
						<div className='flex justify-between pt-2 border-t border-edge'>
							<span className='text-sm font-semibold'>Остаток:</span>
							<span className='text-sm font-bold text-red-600'>
								{formatCurrency(deal.clientRemaining)}
							</span>
						</div>
					</div>
				</div>

				<div className='p-4 bg-wash/30 rounded-lg border border-edge'>
					<h3 className='text-sm font-semibold text-muted uppercase tracking-wider mb-3'>
						Инвесторы
					</h3>
					<div className='space-y-4'>
						{deal.dealInvestors.map((di, i) => {
							const isLast = deal.dealInvestors.length - 1 === i

							return (
								<div key={di.investor.id} className='space-y-2'>
									<div className='text-sm font-medium text-accent'>
										{formatFullName(
											di.investor.lastName,
											di.investor.firstName,
											di.investor.middleName,
										)}
									</div>
									<div className='flex justify-between'>
										<span className='text-sm text-muted'>
											Сумма инвестирования:
										</span>
										<span className='text-sm font-medium'>
											{formatCurrency(di.investorTotalAmount)}
										</span>
									</div>
									<div className='flex justify-between'>
										<span className='text-sm text-muted'>Наценка:</span>
										<span className='text-sm font-medium'>
											{formatCurrency(di.investorMarkup)}
										</span>
									</div>
									<div className='flex justify-between'>
										<span className='text-sm text-muted'>Процент наценки</span>
										<span className='text-sm font-medium'>
											{di.investorMarkupPercent}%
										</span>
									</div>
									<div className='flex justify-between'>
										<span className='text-sm text-muted'>Сумма к оплате:</span>
										<span className='text-sm font-medium'>
											{formatCurrency(di.investorTotalReturn)}
										</span>
									</div>
									<div className='flex justify-between'>
										<span className='text-sm text-muted'>Выплачено:</span>
										<span className='text-sm font-medium text-green-600'>
											{formatCurrency(di.paid)}
										</span>
									</div>
									<div
										className={cn(
											' flex justify-between pt-2',
											!isLast && 'pb-2 border-b border-edge',
											isAlone && 'border-t border-edge',
										)}
									>
										<span className='text-sm font-semibold'>Остаток:</span>
										<span className='text-sm font-bold text-red-600'>
											{formatCurrency(di.remaining)}
										</span>
									</div>
								</div>
							)
						})}
					</div>
				</div>
			</div>

			<div className='mt-4 pt-4 border-t border-edge flex gap-2 flex-col text-sm md:flex-row md:gap-4'>
				<div>
					<span className='text-muted'>Первоначальный взнос:</span>{' '}
					<span className='font-medium'>
						{formatCurrency(deal.firstPayment)}
					</span>
				</div>
				<div>
					<span className='text-muted'>Ежемесячный платеж:</span>{' '}
					<span className='font-medium'>
						{formatCurrency(deal.monthlyPayment)}
					</span>
				</div>
			</div>
		</Card>
	)
}
