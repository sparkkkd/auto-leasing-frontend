import { cn } from '@/shared/utils'

import { BaseSkeleton, Card } from '@/components/ui'

interface DocumentCardSkeletonProps {
	className?: string
}

export const DocumentCardSkeleton = ({
	className,
}: DocumentCardSkeletonProps) => {
	return (
		<Card className={cn('p-4 space-y-3', className)}>
			<div className='flex gap-x-3'>
				<BaseSkeleton className='w-[33px] h-[33px]' />
				<div className='w-full'>
					<BaseSkeleton className='w-1/4 h-4' />
					<BaseSkeleton className='mt-0.5 w-1/3 h-4' />
				</div>
			</div>

			<div className='w-full flex items-center gap-x-2'>
				<BaseSkeleton className='w-1/6 h-6' />
				<BaseSkeleton className='w-1/2 h-4' />
			</div>

			<BaseSkeleton className='mt-2 w-1/3 h-4' />
		</Card>
	)
}
