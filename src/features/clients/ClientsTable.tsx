import { Badge } from '@/components/ui'
import { BaseSkeleton } from '@/components/ui/BaseSkeleton'
import { formatCarsSummary } from '@/entities/client'
import type { ClientListItem } from '@/entities/client/types'
import { routes } from '@/shared/routes'
import { cn, formatFullName, formatPhone } from '@/shared/utils'

interface ClientsTableProps {
	className?: string
	clients: ClientListItem[]
	isLoading: boolean
	isFetching: boolean
	onClick: (id: string) => void
}

export const ClientsTable = ({
	className,
	clients,
	isLoading,
	onClick,
	isFetching,
}: ClientsTableProps) => {
	if (!isLoading && clients.length === 0) {
		return <div className='p-8 text-center text-muted'>Клиенты не найдены</div>
	}

	return (
		<table
			className={cn(
				'w-full border-separate border-spacing-0 border border-edge rounded-lg overflow-hidden',
				className,
			)}
		>
			<thead>
				<tr className='bg-wash'>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/3'>
						Клиент
					</th>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/4'>
						Телефон
					</th>
					<th className='text-left py-3 px-4 text-sm font-medium text-muted w-1/4'>
						Автомобили
					</th>
					<th className='text-center py-3 px-4 text-sm font-medium text-muted w-1/6'>
						Сделки
					</th>
				</tr>
			</thead>
			<tbody>
				{isLoading
					? Array.from({ length: 5 }).map((_, i) => (
							<tr key={i} className='border-b border-edge last:border-none'>
								<td className='py-3 px-4'>
									<BaseSkeleton className='w-40 h-4' />
								</td>
								<td className='py-3 px-4'>
									<BaseSkeleton className='w-28 h-4' />
								</td>
								<td className='py-3 px-4'>
									<BaseSkeleton className='w-32 h-4' />
								</td>
								<td className='py-3 px-4 flex justify-center'>
									<BaseSkeleton className='w-20 h-4' />
								</td>
							</tr>
						))
					: clients.map((client) => (
							<ClientRow
								key={client.id}
								client={client}
								onClick={onClick}
								isFetching={isFetching}
							/>
						))}
			</tbody>
		</table>
	)
}

interface ClientRow {
	client: ClientListItem
	isFetching: boolean
	onClick: (id: string) => void
}

const ClientRow = ({ client, onClick, isFetching }: ClientRow) => {
	return (
		<tr
			key={client.id}
			className={cn(
				'border-b border-edge last:border-b-0 hover:bg-wash/50 transition-colors cursor-pointer duration-200',
				isFetching && 'opacity-50 pointer-events-none',
			)}
			onClick={() => onClick(routes.clients.details(client.id))}
		>
			<td className='py-3 px-4'>
				<div className='text-sm font-medium text-ink'>
					{formatFullName(client.lastName, client.firstName, client.middleName)}
				</div>
			</td>
			<td className='py-3 px-4 text-sm text-ink'>
				{formatPhone(client.phone)}
			</td>
			<td className='py-3 px-4 text-sm text-ink'>
				{formatCarsSummary(client)}
			</td>
			<td className='py-3 px-4'>
				<div className='flex items-center justify-center gap-x-2'>
					<span className='text-sm'>{client._count.deals}</span>
					{client.deals.some((d) => d.status === 'ACTIVE') && (
						<Badge
							variant='success'
							className='text-[11px] text-center leading-[120%]'
						>
							Есть активная
						</Badge>
					)}
				</div>
			</td>
		</tr>
	)
}
