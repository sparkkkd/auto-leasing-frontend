import { useState } from 'react'
import toast from 'react-hot-toast'

export function useClipboard(timeout = 2000) {
	const [isCopied, setIsCopied] = useState(false)

	const copy = async (
		text: string,
		successMessage = 'Скопировано в буфер обмена',
	) => {
		if (!text) return

		try {
			await navigator.clipboard.writeText(text)
			setIsCopied(true)
			toast.success(successMessage)

			setTimeout(() => {
				setIsCopied(false)
			}, timeout)
		} catch (err) {
			toast.error('Не удалось скопировать')
			console.error('Failed to copy:', err)
		}
	}

	return { copy, isCopied }
}
