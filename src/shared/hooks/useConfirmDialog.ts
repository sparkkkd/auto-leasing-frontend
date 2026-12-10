import { useCallback, useRef, useState } from 'react'

interface ConfirmDialogState {
	isOpen: boolean
	isLoading: boolean
	onConfirm: (() => Promise<void>) | null
}

export const useConfirmDialog = () => {
	const [state, setState] = useState<ConfirmDialogState>({
		isOpen: false,
		isLoading: false,
		onConfirm: null,
	})

	const onConfirmRef = useRef<(() => Promise<void>) | null>(null)

	const open = useCallback((onConfirm: () => Promise<void>) => {
		onConfirmRef.current = onConfirm
		setState({ isOpen: true, isLoading: false, onConfirm })
	}, [])

	const close = useCallback(() => {
		onConfirmRef.current = null
		setState({ isOpen: false, isLoading: false, onConfirm: null })
	}, [])

	const handleConfirm = useCallback(async () => {
		const confirmFn = onConfirmRef.current
		if (!confirmFn) return

		setState((prev) => ({ ...prev, isLoading: true }))
		try {
			await confirmFn()
			close()
		} catch (error) {
			setState((prev) => ({ ...prev, isLoading: false }))
			throw error
		}
	}, [close])

	return {
		isOpen: state.isOpen,
		isLoading: state.isLoading,
		open,
		close,
		handleConfirm,
	}
}
