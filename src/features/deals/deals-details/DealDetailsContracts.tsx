import { Button, Card } from '@/components/ui'
import {
	useGenerateClientDocument,
	useGenerateInvestorDocument,
} from '@/entities/document'
import { DownloadIcon } from '@/shared/icons/DownloadIcon'
import { cn } from '@/shared/utils'

interface DealDetailsContractsProps {
	className?: string
	dealId: string
	investors: {
		id: string
		fullName: string
	}[]
	contractNumber?: string
}

export const DealDetailsContracts = ({
	className,
	dealId,
	investors,
	contractNumber,
}: DealDetailsContractsProps) => {
	const generateClientDoc = useGenerateClientDocument()
	const generateInvestorDoc = useGenerateInvestorDocument()

	return (
		<Card>
			<div className={cn('flex flex-col gap-y-4', className)}>
				<h2 className='text-lg font-semibold'>Скачать договоры по сделке</h2>

				<div className='flex gap-4'>
					<Button
						variant='success'
						size='sm'
						disabled={generateClientDoc.isPending}
						onClick={() =>
							generateClientDoc.mutate({
								dealId,
								contractNumber,
							})
						}
					>
						<DownloadIcon className='w-3.5 h-3.5' />
						{generateClientDoc.isPending
							? 'Генерация...'
							: 'Договор с клиентом'}
					</Button>

					<div>
						{investors.map((i) => (
							<Button
								variant='info'
								size='sm'
								disabled={generateInvestorDoc.isPending}
								onClick={() =>
									generateInvestorDoc.mutate({
										dealId,
										investorId: i.id,
										investorName: i.fullName,
									})
								}
							>
								<DownloadIcon className='w-3.5 h-3.5' />
								{generateInvestorDoc.isPending
									? 'Генерация...'
									: `Договор с инвестором ${i.fullName}`}
							</Button>
						))}
					</div>
				</div>
			</div>
		</Card>
	)
}
