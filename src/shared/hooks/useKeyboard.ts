import { useEffect } from 'react'

type KeyPredicate = (event: KeyboardEvent) => boolean

export function useKeyboard(
	key: string | KeyPredicate,
	callback: (event: KeyboardEvent) => void,
	options?: { target?: HTMLElement | Window; event?: 'keydown' | 'keyup' },
) {
	const target = options?.target ?? window
	const eventType = options?.event ?? 'keydown'

	useEffect(() => {
		const listener = (e: Event) => {
			const keyboardEvent = e as KeyboardEvent

			const isMatch =
				typeof key === 'string' ? keyboardEvent.key === key : key(keyboardEvent)

			if (isMatch) {
				keyboardEvent.preventDefault()
				callback(keyboardEvent)
			}
		}

		target.addEventListener(eventType, listener)
		return () => target.removeEventListener(eventType, listener)
	}, [key, callback, target, eventType])
}
