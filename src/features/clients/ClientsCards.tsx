import { Badge, Card } from '@/components/ui'
import { BaseSkeleton } from '@/components/ui/BaseSkeleton'
import type { ClientListItem } from '@/entities/client/types'
import { routes } from '@/shared/routes'
import { cn, formatFullName } from '@/shared/utils'

interface ClientsCardsProps {
	className?: string
	clients: ClientListItem[]
	isLoading: boolean
	isFetching: boolean
	onClick: (id: string) => void
}

export const ClientsCards = ({
	className,
	clients,
	isLoading,
	isFetching,
	onClick,
}: ClientsCardsProps) => {
	return (
		<div className={cn(className)}>
			{isLoading ? (
				Array.from({ length: 5 }).map((_, i) => (
					<div key={i} className='p-4 space-y-3'>
						<BaseSkeleton className='w-3/4 h-5' />
						<BaseSkeleton className='w-1/2 h-4' />
						<div className='flex gap-2'>
							<BaseSkeleton className='w-16 h-5' />
							<BaseSkeleton className='w-16 h-5' />
						</div>
					</div>
				))
			) : clients.length === 0 ? (
				<div className='p-8 text-center text-muted'>Клиенты не найдены</div>
			) : (
				<div className='flex flex-col gap-y-4'>
					{clients.map((client) => (
						<ClientCard
							key={client.id}
							client={client}
							onClick={onClick}
							isFetching={isFetching}
						/>
					))}
				</div>
			)}
		</div>
	)
}

interface ClientCardProps {
	client: ClientListItem
	isFetching: boolean
	onClick: (id: string) => void
}

const ClientCard = ({ client, onClick, isFetching }: ClientCardProps) => {
	return (
		<Card
			key={client.id}
			className={cn(
				'p-4 hover:bg-wash/50 active:bg-wash transition-colors cursor-pointer duration-200',
				isFetching && 'opacity-50 pointer-events-none',
			)}
			onClick={() => onClick(routes.clients.details(client.id))}
		>
			<div className='flex items-start justify-between gap-x-3'>
				<div className='min-w-0'>
					<div className='text-base font-semibold text-ink truncate'>
						{formatFullName(
							client.lastName,
							client.firstName,
							client.middleName,
						)}
					</div>
					<div className='text-sm text-muted mt-1'>{client.phone}</div>
				</div>
				<svg
					width='20'
					height='20'
					viewBox='0 0 20 20'
					fill='none'
					className='shrink-0 text-muted mt-1'
				>
					<path
						d='M7.5 15L12.5 10L7.5 5'
						stroke='currentColor'
						strokeWidth='1.5'
						strokeLinecap='round'
						strokeLinejoin='round'
					/>
				</svg>
			</div>

			<div className='mt-3 pt-3 border-t border-edge flex items-center gap-x-2'>
				<Badge variant='default' className='text-[11px]'>
					Авто: {client._count.cars}
				</Badge>
				<Badge variant='default' className='text-[11px]'>
					Сделки: {client._count.deals}
				</Badge>
				{client.deals.some((d) => d.status === 'ACTIVE') && (
					<Badge variant='success' className='text-[11px]'>
						Есть активная
					</Badge>
				)}
			</div>
		</Card>
	)
}
