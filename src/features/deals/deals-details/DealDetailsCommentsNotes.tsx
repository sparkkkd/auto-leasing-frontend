import { Card } from '@/components/ui'
import { cn } from '@/shared/utils'

interface DealDetailsCommentsNotesProps {
	className?: string
	comments?: string | null
	notes?: string[]
}

export const DealDetailsCommentsNotes = ({
	className,
	comments,
	notes,
}: DealDetailsCommentsNotesProps) => {
	return (
		<Card>
			<div className={cn(className)}>
				<h2 className='mb-2 text-lg font-semibold'>Комментарии и заметки</h2>

				{!comments && notes?.length === 0 && (
					<div className='text-sm text-muted'>Тут пока пусто...</div>
				)}

				{comments && (
					<div className='mt-4'>
						<div className='text-xs font-medium text-muted uppercase tracking-wider mb-1'>
							Комментарии
						</div>
						<div className='text-sm whitespace-pre-wrap'>{comments}</div>
					</div>
				)}

				{notes && notes.length > 0 && (
					<div className='mt-4'>
						<div className='text-xs font-medium text-muted uppercase tracking-wider mb-2'>
							Заметки
						</div>
						<ul className='space-y-2'>
							{notes.map((note, index) => (
								<li
									key={index}
									className='text-sm bg-wash/50 p-2 rounded border border-edge'
								>
									<span className='text-muted'>{index + 1}.</span> {note}
								</li>
							))}
						</ul>
					</div>
				)}
			</div>
		</Card>
	)
}
