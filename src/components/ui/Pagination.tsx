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
				'flex flex-col sm:flex-row items-center justify-between gap-3 px-4 py-3 pb-0 border-t border-edge',
				className,
			)}
		>
			{/* Информация о записях */}
			<div className='text-sm text-muted'>
				Показано{' '}
				<span className='font-medium text-ink'>
					{from}–{to}
				</span>{' '}
				из <span className='font-medium text-ink'>{totalItems}</span>
			</div>

			{/* Кнопки навигации */}
			<div className='flex items-center gap-x-2'>
				<button
					onClick={() => onPageChange(currentPage - 1)}
					disabled={currentPage === 1}
					className='px-3 py-1.5 text-sm font-medium rounded-lg border border-edge text-ink hover:bg-wash transition-colors disabled:opacity-40 disabled:cursor-not-allowed'
				>
					Назад
				</button>

				<div className='text-sm font-medium text-ink px-2'>
					{currentPage} из {totalPages}
				</div>

				<button
					onClick={() => onPageChange(currentPage + 1)}
					disabled={currentPage === totalPages}
					className='px-3 py-1.5 text-sm font-medium rounded-lg border border-edge text-ink hover:bg-wash transition-colors disabled:opacity-40 disabled:cursor-not-allowed'
				>
					Вперёд
				</button>
			</div>
		</div>
	)
}
