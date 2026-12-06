import { Button, Card } from '@/components/ui'
import type { InvestorDetails } from '@/entities/investor/types'
import { formatPhone } from '@/shared/utils'

interface InvestorDetailsHeaderProps {
	investor: InvestorDetails
}

export const InvestorDetailsHeader = ({
	investor,
}: InvestorDetailsHeaderProps) => {
	return (
		<Card className='p-4 md:p-6'>
			<div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4'>
				<div>
					<h1 className='text-2xl font-bold'>{investor.name}</h1>
					<div className='mt-2 space-y-1'>
						{investor.phone && (
							<div className='text-sm text-muted'>
								<span className='font-medium '>Телефон:</span>{' '}
								{formatPhone(investor.phone)}
							</div>
						)}
						{investor.email && (
							<div className='text-sm text-muted'>
								<span className='font-medium'>Email:</span> {investor.email}
							</div>
						)}
					</div>
				</div>
				<div className='flex gap-2'>
					<Button variant='outline' size='sm'>
						Редактировать
					</Button>
					<Button variant='danger' size='sm'>
						Удалить
					</Button>
				</div>
			</div>
		</Card>
	)
}
