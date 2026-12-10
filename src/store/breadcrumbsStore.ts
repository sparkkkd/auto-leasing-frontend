import { create } from 'zustand'

export interface BreadcrumbItem {
	label: string
	path: string | null
}

interface BreadcrumbsState {
	breadcrumbs: BreadcrumbItem[]
	setBreadcrumbs: (breadcrumbs: BreadcrumbItem[]) => void
	clearBreadcrumbs: () => void
}

export const useBreadcrumbsStore = create<BreadcrumbsState>((set) => ({
	breadcrumbs: [],
	setBreadcrumbs: (breadcrumbs) => set({ breadcrumbs }),
	clearBreadcrumbs: () => set({ breadcrumbs: [] }),
}))
