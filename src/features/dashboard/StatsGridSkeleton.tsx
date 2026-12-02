import { Card } from '@/components/ui'
import { cn } from '@/shared/utils'

interface StatsGridSkeletonProps {
	className?: string
}

export const StatsGridSkeleton = ({ className }: StatsGridSkeletonProps) => {
	return (
		<div className={cn('mt-4 grid grid-cols-4 gap-x-2.5', className)}>
			{Array.from({ length: 4 }).map((_, i) => (
				<Card key={i} className='py-3 px-4 border border-edge'>
					<div className='animate-pulse space-y-2'>
						<div className='h-[28px] w-2/3 rounded bg-wash' />
						<div className='h-[57px] w-1/2 rounded bg-wash' />
					</div>
				</Card>
			))}
		</div>
	)
}
