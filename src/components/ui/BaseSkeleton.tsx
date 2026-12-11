import { cn } from '@/shared/utils'

interface BaseSkeletonProps {
	className?: string
}

export const BaseSkeleton = ({ className }: BaseSkeletonProps) => {
	return <div className={cn('animate-pulse bg-wash rounded-md', className)} />
}
