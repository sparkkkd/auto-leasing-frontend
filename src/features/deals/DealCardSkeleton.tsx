import { cn } from '@/shared/utils'

import { BaseSkeleton, Card } from '@/components/ui'

interface DealCardSkeletonProps {
	className?: string
}

export const DealCardSkeleton = ({ className }: DealCardSkeletonProps) => {
	return (
		<Card className={cn('p-4', className)}>
			<div className='flex justify-between'>
				<BaseSkeleton className='w-1/4 h-6' />
				<BaseSkeleton className='w-1/4 h-6' />
			</div>
			<BaseSkeleton className='mt-[7px] w-1/2 h-4' />

			<div className='mt-[7px] flex gap-x-1'>
				<BaseSkeleton className='w-1/4 h-4' />
				<BaseSkeleton className='w-1/4 h-4' />
			</div>

			<BaseSkeleton className='my-3 w-full h-[1px] bg-edge/50' />

			<div className='flex justify-between'>
				<BaseSkeleton className='w-1/5 h-4' />
				<BaseSkeleton className='w-1/5 h-4' />
			</div>
		</Card>
	)
}
