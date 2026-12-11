import toast from 'react-hot-toast'

import { Button } from '@/components/ui'
import { useDownloadDocument } from '@/entities/document/hooks'
import { DownloadIcon } from '@/shared/icons/DownloadIcon'
import { cn } from '@/shared/utils'

interface DownloadDocumentButtonProps {
	documentId: string
	fallbackName: string
	className?: string
	children?: React.ReactNode
}

export const DownloadDocumentButton = ({
	documentId,
	fallbackName,
	className,
	children,
}: DownloadDocumentButtonProps) => {
	const { download, isDownloading } = useDownloadDocument()

	const handleClick = async () => {
		try {
			await download({ id: documentId, fallbackName })
			toast.success('Документ скачан')
		} catch {
			//
		}
	}

	return (
		<Button
			type='button'
			variant='outline'
			size='sm'
			className={cn(className)}
			onClick={handleClick}
			disabled={isDownloading}
		>
			{isDownloading ? (
				<>
					<svg className='animate-spin h-4 w-4' viewBox='0 0 24 24' fill='none'>
						<circle
							className='opacity-25'
							cx='12'
							cy='12'
							r='10'
							stroke='currentColor'
							strokeWidth='4'
						/>
						<path
							className='opacity-75'
							fill='currentColor'
							d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z'
						/>
					</svg>
					{/* Скачивание... */}
				</>
			) : (
				children || (
					<>
						<DownloadIcon className='w-4 h-4' />
						{/* Скачать */}
					</>
				)
			)}
		</Button>
	)
}
