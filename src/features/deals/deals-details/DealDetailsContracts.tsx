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

				<div className='flex flex-col gap-4'>
					<div className='flex flex-col gap-y-2'>
						Договор с клиентом
						<Button
							className='w-fit'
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
					</div>

					<div className='flex flex-col gap-y-2'>
						<div>
							Договор с {investors.length === 1 ? 'инвестором' : 'инвесторами'}
						</div>
						<div className='flex flex-col gap-y-2'>
							{investors.map((i) => (
								<Button
									key={i.id}
									className='w-fit'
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
										: `${i.fullName}`}
								</Button>
							))}
						</div>
					</div>
				</div>
			</div>
		</Card>
	)
}
