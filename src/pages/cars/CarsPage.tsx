import { Button } from '@/components/ui'
import { CreateCarModal } from '@/features/cars/CreateCarModal'
import { cn } from '@/shared/utils'
import { useState } from 'react'

interface CarsPageProps {
	className?: string
}

export const CarsPage = ({ className }: CarsPageProps) => {
	const [isCreateModalOpen, setIsCreateModalOpen] = useState<boolean>(false)

	return (
		<div className={cn(className)}>
			<h1 className='text-2xl'>Машины</h1>
			<Button onClick={() => setIsCreateModalOpen(true)}>
				Добавить машину
			</Button>

			<CreateCarModal
				isOpen={isCreateModalOpen}
				onClose={() => setIsCreateModalOpen(false)}
			/>
		</div>
	)
}
