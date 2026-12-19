import { useEffect, useState } from 'react'
import { Document, Page, pdfjs } from 'react-pdf'
import 'react-pdf/dist/Page/AnnotationLayer.css'
import 'react-pdf/dist/Page/TextLayer.css'

import { Spinner } from '@/components/ui'
import api from '@/shared/api/axios'
import { useMediaQuery } from '@/shared/hooks'

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`

interface PdfPreviewProps {
	documentId: string
}

export const PdfPreview = ({ documentId }: PdfPreviewProps) => {
	const isMobile = useMediaQuery('(max-width: 768px)')

	const [numPages, setNumPages] = useState<number | null>(null)
	const [pdfUrl, setPdfUrl] = useState<string | null>(null)
	const [isLoading, setIsLoading] = useState(true)
	const [error, setError] = useState<string | null>(null)

	useEffect(() => {
		let objectUrl: string | null = null

		const loadPdf = async () => {
			try {
				setIsLoading(true)
				setError(null)

				const response = await api.get(`/documents/${documentId}/download`, {
					responseType: 'blob',
				})

				objectUrl = URL.createObjectURL(response.data)
				setPdfUrl(objectUrl)
			} catch (err) {
				console.error('Ошибка загрузки PDF:', err)
				setError('Не удалось загрузить документ. Проверьте права доступа.')
			} finally {
				setIsLoading(false)
			}
		}

		loadPdf()

		return () => {
			if (objectUrl) {
				URL.revokeObjectURL(objectUrl)
			}
		}
	}, [documentId])

	const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
		setNumPages(numPages)
	}

	if (isLoading) {
		return (
			<div className='flex flex-col items-center justify-center min-h-[400px] bg-wash/30 rounded-lg'>
				<Spinner />
				<span className='mt-2 text-sm text-muted'>Загрузка превью PDF...</span>
			</div>
		)
	}

	if (error || !pdfUrl) {
		return (
			<div className='flex flex-col items-center justify-center min-h-[400px] bg-red-50 text-red-600 rounded-lg border border-red-200'>
				<span className='text-2xl mb-2'>⚠️</span>
				<span>{error || 'Ошибка отображения PDF'}</span>
			</div>
		)
	}

	return (
		<div className='w-full max-w-[350px] md:max-w-[600px] mx-auto flex flex-col items-center rounded-lg overflow-hidden'>
			<Document
				file={pdfUrl}
				onLoadSuccess={onDocumentLoadSuccess}
				onLoadError={() => setError('Ошибка парсинга PDF-файла')}
				loading={
					<div className='flex items-center justify-center min-h-[400px]'>
						<Spinner />
					</div>
				}
			>
				<Page
					pageNumber={1}
					renderTextLayer={false}
					renderAnnotationLayer={false}
					className='shadow-md rounded-lg'
					width={!isMobile ? 600 : 350}
				/>
			</Document>

			{numPages && numPages > 1 && (
				<div className='w-full text-center py-2 text-xs text-muted bg-wash border-t border-edge'>
					Показана страница 1 из {numPages}. Для полного просмотра скачайте
					документ.
				</div>
			)}
		</div>
	)
}
