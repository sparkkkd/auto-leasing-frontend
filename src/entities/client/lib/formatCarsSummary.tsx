import type { ClientListItem } from '@/entities/client/types'

export const formatCarsSummary = (client: ClientListItem) => {
	if (client._count.cars === 0) return 'Нет'
	if (client.cars.length === 0) return `${client._count.cars} авто`

	const firstCar = client.cars[0]
	const carName = `${firstCar.make} ${firstCar.model}`
	return client._count.cars > 1
		? `${carName} и ещё ${client._count.cars - 1}`
		: carName
}
