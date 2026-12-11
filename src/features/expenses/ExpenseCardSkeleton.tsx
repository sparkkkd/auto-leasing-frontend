import { BaseSkeleton, Card } from '@/components/ui'

import { cn } from '@/shared/utils'

interface ExpenseCardSkeletonProps {
	className?: string
}

export const ExpenseCardSkeleton = ({
	className,
}: ExpenseCardSkeletonProps) => {
	return (
		<Card className={cn('p-4', className)}>
			<div className='flex justify-between'>
				<div className='w-full flex items-center gap-x-2'>
					<BaseSkeleton className='w-1/6 h-6' />
					<BaseSkeleton className='w-1/6 h-6' />
				</div>
				<BaseSkeleton className='w-1/5 h-6' />
			</div>

			<BaseSkeleton className='mt-1.5 w-1/3 h-4' />
			<BaseSkeleton className='mt-0.5 w-1/5 h-4' />
			<BaseSkeleton className='mt-0.5 w-1/6 h-4' />

			<BaseSkeleton className='my-3 w-full h-[1px] bg-edge/50' />

			<BaseSkeleton className='mt-[1px] w-1/3 h-5' />
		</Card>
	)
}
