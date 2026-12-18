import { Button, Card } from '@/components/ui'
import { useGenerateDocument } from '@/entities/document'
import { DownloadIcon } from '@/shared/icons/DownloadIcon'
import { cn } from '@/shared/utils'

interface DealDetailsContractsProps {
	className?: string
	dealId: string
	contractNumber?: string
}

export const DealDetailsContracts = ({
	className,
	dealId,
	contractNumber,
}: DealDetailsContractsProps) => {
	const generateDoc = useGenerateDocument()

	return (
		<Card>
			<div className={cn('flex flex-col gap-y-4', className)}>
				<h2 className='text-lg font-semibold'>Скачать договоры по сделке</h2>

				<div className='flex gap-4'>
					<Button
						variant='success'
						size='sm'
						disabled={generateDoc.isPending}
						onClick={() =>
							generateDoc.mutate({
								dealId,
								contractNumber,
								template: 'contract-client',
							})
						}
					>
						<DownloadIcon className='w-3.5 h-3.5' />
						{generateDoc.isPending ? 'Генерация...' : 'Договор с клиентом'}
					</Button>

					<Button
						variant='info'
						size='sm'
						disabled={generateDoc.isPending}
						onClick={() =>
							generateDoc.mutate({
								dealId,
								contractNumber,
								template: 'contract-investor',
							})
						}
					>
						<DownloadIcon className='w-3.5 h-3.5' />
						{generateDoc.isPending ? 'Генерация...' : 'Договор с инвестором'}
					</Button>
				</div>
			</div>
		</Card>
	)
}
