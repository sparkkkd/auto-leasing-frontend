import type { ReactNode } from 'react'

interface SensetiveProps {
	isShow: boolean
	children: ReactNode
}

export const Sensetive = ({ isShow, children }: SensetiveProps) => {
	return <>{!isShow ? '**************' : children}</>
}
