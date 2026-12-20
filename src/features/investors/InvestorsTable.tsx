import { Badge, BaseSkeleton } from '@/components/ui'
import { cn, formatFullName, formatPhone } from '@/shared/utils'

import { INVESTOR_TYPE_MAP } from '@/entities/investor'
import type { InvestorListItem } from '@/entities/investor/types'
import { routes } from '@/shared/routes'

interface InvestorsTableProps {
	className?: string
	investors: InvestorListItem[]
	isLoading: boolean
	isFetching: boolean
	onClick: (id: string) => void
}

export const InvestorsTable = ({
	className,
	investors,
	isLoading,
	onClick,
	isFetching,
}: InvestorsTableProps) => {
	if (!isLoading && investors.length === 0) {
		return (
			<div className='p-8 text-center text-muted hidden md:flex'>
				Инвесторы не найдены
			</div>
		)
	}

	return (
		<table className={cn('w-full rounded-xl overflow-hidden', className)}>
			<thead>
				<tr className='bg-wash'>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/3'>
						Инвестор
					</th>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/4'>
						Тип
					</th>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/4'>
						Контакты
					</th>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/6'>
						Сделки
					</th>
				</tr>
			</thead>
			<tbody>
				{isLoading
					? Array.from({ length: 5 }).map((_, i) => (
							<tr key={i} className='border-b border-edge/50'>
								<td className='py-3 px-4'>
									<BaseSkeleton className='w-40 h-4' />
								</td>
								<td className='py-3 px-4'>
									<BaseSkeleton className='w-24 h-4' />
								</td>
								<td className='py-3 px-4'>
									<BaseSkeleton className='w-28 h-4' />
								</td>
								<td className='py-3 px-4'>
									<BaseSkeleton className='w-16 h-4' />
								</td>
							</tr>
						))
					: investors.map((investor) => (
							<InvestorRow
								key={investor.id}
								investor={investor}
								isFetching={isFetching}
								onClick={onClick}
							/>
						))}
			</tbody>
		</table>
	)
}

interface InvestorRowProps {
	investor: InvestorListItem
	onClick: (id: string) => void
	isFetching: boolean
}

const InvestorRow = ({ investor, onClick, isFetching }: InvestorRowProps) => {
	console.log(investor)

	return (
		<tr
			className={cn(
				'border-b border-edge/50 last:border-b-0 hover:bg-wash/50 transition-colors cursor-pointer',
				isFetching && 'opacity-50 pointer-events-none',
			)}
			onClick={() => onClick(routes.investors.details(investor.id))}
		>
			<td className='py-3 px-4'>
				<div className='text-sm font-medium'>
					{formatFullName(
						investor.lastName,
						investor.firstName,
						investor.middleName,
					)}
				</div>
			</td>
			<td className='py-3 px-4'>
				<Badge variant={INVESTOR_TYPE_MAP[investor.type].variant}>
					{INVESTOR_TYPE_MAP[investor.type].label}
				</Badge>
			</td>
			<td className='py-3 px-4 text-sm text-muted'>
				{investor.contactPerson && <div>{investor.contactPerson}</div>}
				{investor.phone && <div>{formatPhone(investor.phone)}</div>}
			</td>
			<td className='py-3 px-4 text-sm'>
				{/* {investor._count.dealInvestors} */}
				<div className='flex gap-x-2'>
					<span className='text-sm'>{investor._count.dealInvestors}</span>
					{investor.dealInvestors.some((di) => di.deal.status === 'ACTIVE') && (
						<Badge
							variant='success'
							className='text-[11px] text-center leading-[120%]'
						>
							Есть активная
						</Badge>
					)}
				</div>
			</td>
		</tr>
	)
}
