import { cn } from '@/shared/utils'

import { BaseSkeleton, Card } from '@/components/ui'

interface PaymentCardSkeletonProps {
	className?: string
}

export const PaymentCardSkeleton = ({
	className,
}: PaymentCardSkeletonProps) => {
	return (
		<Card className={cn('p-4', className)}>
			<div className='mb-3 flex justify-between'>
				<div className='w-full'>
					<BaseSkeleton className='w-1/3 h-5' />
					<BaseSkeleton className='mt-0.5 w-1/6 h-4' />
				</div>
				<BaseSkeleton className='w-1/4 h-6' />
			</div>

			<div className='mb-2 w-full flex justify-between'>
				<BaseSkeleton className='w-1/5 h-5' />
				<BaseSkeleton className='w-1/3 h-5' />
			</div>

			<div className='w-full flex justify-between'>
				<BaseSkeleton className='w-1/5 h-5' />
				<div className='w-full flex flex-col gap-y-[1px] items-end'>
					<BaseSkeleton className='w-2/5 h-5' />
					<BaseSkeleton className='w-1/4 h-4' />
					<BaseSkeleton className='w-2/5 h-4' />
				</div>
			</div>

			<BaseSkeleton className='my-2 w-full h-[1px] bg-edge/50' />

			<div className='w-full flex justify-between'>
				<BaseSkeleton className='w-1/5 h-6' />
				<BaseSkeleton className='w-1/4 h-6' />
			</div>
		</Card>
	)
}
