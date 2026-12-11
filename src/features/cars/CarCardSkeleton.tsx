import { cn } from '@/shared/utils'

import { BaseSkeleton, Card } from '@/components/ui'

interface CarCardSkeletonProps {
	className?: string
}

export const CarCardSkeleton = ({ className }: CarCardSkeletonProps) => {
	return (
		<Card className={cn('p-4', className)}>
			<div className='flex justify-between items-start'>
				<div className='w-full'>
					<BaseSkeleton className='w-3/4 h-6' />
					<BaseSkeleton className='mt-1 w-1/2 h-5' />
				</div>
				<BaseSkeleton className='w-1/5 h-6' />
			</div>

			<BaseSkeleton className='my-3 w-full h-[1px] bg-edge/50' />

			<div className='flex justify-between'>
				<BaseSkeleton className='w-1/4 h-5' />
				<BaseSkeleton className='w-1/4 h-5' />
			</div>

			<div className='mt-2 flex justify-between'>
				<BaseSkeleton className='w-2/5 h-5' />
				<BaseSkeleton className='w-2/5 h-5' />
			</div>
		</Card>
	)
}
