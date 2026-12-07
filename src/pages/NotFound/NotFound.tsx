import { Button } from '@/components/ui'
import { routes } from '@/shared/routes'
import { useNavigate } from 'react-router-dom'

export const NotFound = () => {
	const navigate = useNavigate()

	return (
		<div className='w-screen h-screen flex flex-col items-center justify-center gap-4'>
			<div>Страница не найдена</div>
			<Button className='text-white' onClick={() => navigate(routes.dashboard)}>
				Вернуться на главную
			</Button>
		</div>
	)
}
