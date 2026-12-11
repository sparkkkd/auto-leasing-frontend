import { cn } from '@/shared/utils'

import { BaseSkeleton, Card } from '@/components/ui'

interface ClientCardSkeletonProps {
	className?: string
}

export const ClientCardSkeleton = ({ className }: ClientCardSkeletonProps) => {
	return (
		<Card className={cn('p-4', className)}>
			<div className='flex justify-between items-start'>
				<div className='w-full'>
					<BaseSkeleton className='w-3/4 h-6' />
					<BaseSkeleton className='mt-2 w-1/2 h-4' />
				</div>
				<BaseSkeleton className='mt-1 w-5 h-5 rounded-full' />
			</div>
			<div className='mt-3 w-full h-[1px] bg-edge/50' />
			<div className='mt-3 flex gap-x-2'>
				<BaseSkeleton className='w-[50px] h-[24.5px]' />
				<BaseSkeleton className='w-[63px] h-[24.5px]' />
			</div>
		</Card>
	)
}
