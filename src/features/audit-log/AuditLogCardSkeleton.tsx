import { cn } from '@/shared/utils'

import { BaseSkeleton, Card } from '@/components/ui'

interface AuditLogCardSkeletonProps {
	className?: string
}

export const AuditLogCardSkeleton = ({
	className,
}: AuditLogCardSkeletonProps) => {
	return (
		<Card className={cn('p-4', className)}>
			<div className='flex justify-between'>
				<div className='flex w-full'>
					<BaseSkeleton className='w-9 h-8 rounded-full' />

					<div className='ml-2 w-full'>
						<BaseSkeleton className='w-1/2 h-5' />
						<BaseSkeleton className='mt-0.5 w-1/3 h-4' />
					</div>
				</div>

				<BaseSkeleton className='w-1/5 h-6' />
			</div>

			<BaseSkeleton className='my-3 w-full h-[1px] bg-edge/50' />

			<div className='w-full flex justify-between items-center'>
				<BaseSkeleton className='w-1/4 h-5' />
				<BaseSkeleton className='w-4 h-4 rounded-full' />
			</div>

			<BaseSkeleton className='mt-2 w-1/3 h-4' />
		</Card>
	)
}
