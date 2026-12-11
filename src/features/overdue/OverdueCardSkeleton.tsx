import { cn } from '@/shared/utils'

import { BaseSkeleton, Card } from '@/components/ui'

interface OverdueCardSkeletonProps {
	className?: string
}

export const OverdueCardSkeleton = ({
	className,
}: OverdueCardSkeletonProps) => {
	return (
		<Card className={cn('p-4', className)}>
			<div className='w-full flex justify-between'>
				<BaseSkeleton className='w-3/4 h-6' />
				<BaseSkeleton className='w-1/5 h-6' />
			</div>

			<BaseSkeleton className='mt-1 w-2/5 h-5' />
			<BaseSkeleton className='mt-1 w-1/3 h-5' />
			<BaseSkeleton className='mt-2 w-1/3 h-4' />

			<div className='mt-3 w-full flex justify-between'>
				<BaseSkeleton className='w-1/5 h-5' />
				<BaseSkeleton className='w-1/5 h-5' />
			</div>

			<div className='mt-2 w-full flex justify-between'>
				<BaseSkeleton className='w-1/5 h-5' />
				<BaseSkeleton className='w-1/5 h-5' />
			</div>

			<BaseSkeleton className='my-2 w-full h-[1px] bg-edge/50' />

			<div className='w-full flex justify-between'>
				<BaseSkeleton className='w-1/3 h-5' />
				<BaseSkeleton className='w-1/3 h-5' />
			</div>
		</Card>
	)
}
