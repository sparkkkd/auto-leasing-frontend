import { cn } from '@/shared/utils'

interface PaginationProps {
	currentPage: number
	totalPages: number
	totalItems: number
	limit: number
	onPageChange: (page: number) => void
	className?: string
}

export const Pagination = ({
	currentPage,
	totalPages,
	totalItems,
	limit,
	onPageChange,
	className,
}: PaginationProps) => {
	if (totalPages <= 1) return null

	const from = (currentPage - 1) * limit + 1
	const to = Math.min(currentPage * limit, totalItems)

	return (
		<div
			className={cn(
				'flex flex-col sm:flex-row items-center justify-between gap-3 px-4 py-3 pb-0',
				className,
			)}
		>
			<div className='text-sm text-muted'>
				Показано{' '}
				<span className='font-medium'>
					{from}–{to}
				</span>{' '}
				из <span className='font-medium'>{totalItems}</span>
			</div>

			<div className='flex items-center gap-x-2'>
				<button
					onClick={() => onPageChange(currentPage - 1)}
					disabled={currentPage === 1}
					className='px-3 py-1.5 text-sm font-medium rounded-lg border border-edge hover:bg-wash bg-white cursor-pointer transition-colors disabled:opacity-40 disabled:cursor-not-allowed'
				>
					Назад
				</button>

				<div className='text-sm font-medium px-2'>
					{currentPage} из {totalPages}
				</div>

				<button
					onClick={() => onPageChange(currentPage + 1)}
					disabled={currentPage === totalPages}
					className='px-3 py-1.5 text-sm font-medium rounded-lg border border-edge hover:bg-wash bg-white cursor-pointer transition-colors disabled:opacity-40 disabled:cursor-not-allowed'
				>
					Вперёд
				</button>
			</div>
		</div>
	)
}
