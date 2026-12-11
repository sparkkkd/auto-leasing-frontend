import { BaseSkeleton } from '@/components/ui/BaseSkeleton'
import { cn } from '@/shared/utils'

interface OverdueTableSkeletonProps {
	className?: string
	rows?: number
}

export const OverdueTableSkeleton = ({
	className,
	rows = 3,
}: OverdueTableSkeletonProps) => {
	return (
		<table className={cn('w-full rounded-xl overflow-hidden', className)}>
			<thead>
				<tr className='bg-wash'>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/4'>
						Клиент
					</th>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/5'>
						Сделка
					</th>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/6'>
						Платёж
					</th>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/6'>
						Сумма
					</th>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/6'>
						Дата
					</th>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/5'>
						Статус
					</th>
				</tr>
			</thead>
			<tbody>
				{Array.from({ length: rows }).map((_, i) => (
					<tr key={i} className='border-b border-edge last:border-none'>
						<td className='py-3 px-4'>
							<div className='flex flex-col gap-y-1'>
								<BaseSkeleton className='w-44 h-4' />
								<BaseSkeleton className='w-32 h-4' />
							</div>
						</td>
						<td className='py-3 px-4'>
							<BaseSkeleton className='w-24 h-4' />
						</td>
						<td className='py-3 px-4'>
							<BaseSkeleton className='w-20 h-4' />
						</td>
						<td className='py-3 px-4'>
							<BaseSkeleton className='w-24 h-4' />
						</td>
						<td className='py-3 px-4'>
							<BaseSkeleton className='w-24 h-4' />
						</td>
						<td className='py-3 px-4'>
							<BaseSkeleton className='w-28 h-5' />
						</td>
					</tr>
				))}
			</tbody>
		</table>
	)
}
