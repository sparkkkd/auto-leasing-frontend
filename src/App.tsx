import { Toaster } from 'react-hot-toast'
import { Navigate, Route, Routes } from 'react-router-dom'

import { ScrollToTop } from '@/shared/components/ScrollToTop'
import { useTheme } from '@/shared/hooks/useTheme'
import { routes } from '@/shared/routes'

import { ProtectedRoute } from '@/features/auth/ProtectedRoute'
import { MainLayout } from '@/widgets/MainLayout'

import { AuditLogDetailsPage } from '@/pages/AuditLogs/AuditLogDetailsPage'
import { AuditLogsPage } from '@/pages/AuditLogs/AuditLogsPage'
import { CarDetailsPage } from '@/pages/Cars/CarDetailsPage'
import { CarsPage } from '@/pages/Cars/CarsPage'
import { ClientDetailsPage } from '@/pages/Clients/ClientDetailsPage'
import { ClientsPage } from '@/pages/Clients/ClientsPage'
import { DashboardPage } from '@/pages/Dashboard/DashboardPage'
import { DocumentDetailsPage } from '@/pages/Documents/DocumentDetailsPage'
import { DocumentsPage } from '@/pages/Documents/DocumentsPage'
import { EmployeesPage } from '@/pages/Employees/EmployeesPage'
import { ExpenseDetailsPage } from '@/pages/Expenses/ExpenseDetailsPage'
import { ExpensesPage } from '@/pages/Expenses/ExpensesPage'
import { InvestorDetailsPage } from '@/pages/Investors/InvestorDetailsPage'
import { InvestorsPage } from '@/pages/Investors/InvestorsPage'
import { LoginPage } from '@/pages/Login/LoginPage'
import { NotFound } from '@/pages/NotFound/NotFound'
import { OverduePage } from '@/pages/Overdue/OverduePage'
import { PaymentDetailsPage } from '@/pages/Payments/PaymentDetailsPage'
import { PaymentsPage } from '@/pages/Payments/PaymentsPage'
import { DealDetailsPage } from './pages/Deals/DealDetailsPage'
import { DealsPage } from './pages/Deals/DealsPage'

function App() {
	const { theme } = useTheme()

	return (
		<>
			<ScrollToTop />

			<Routes>
				{/* Public routes */}
				<Route path={routes.login} element={<LoginPage />} />

				{/* Protected routes */}
				<Route element={<ProtectedRoute />}>
					<Route element={<MainLayout />}>
						<Route path={routes.dashboard} element={<DashboardPage />} />

						<Route path={routes.auditLogs.list} element={<AuditLogsPage />} />
						<Route path='/audit-logs/:id' element={<AuditLogDetailsPage />} />

						<Route path={routes.clients.list} element={<ClientsPage />} />
						<Route path='/clients/:id' element={<ClientDetailsPage />} />

						<Route path={routes.investors.list} element={<InvestorsPage />} />
						<Route path='/investors/:id' element={<InvestorDetailsPage />} />

						<Route path={routes.cars.list} element={<CarsPage />} />
						<Route path='/cars/:id' element={<CarDetailsPage />} />

						<Route path={routes.deals.list} element={<DealsPage />} />
						<Route path='/deals/:id' element={<DealDetailsPage />} />

						<Route path={routes.overdue} element={<OverduePage />} />

						<Route path={routes.payments.list} element={<PaymentsPage />} />
						<Route path='/payments/:id' element={<PaymentDetailsPage />} />

						<Route path={routes.documents.list} element={<DocumentsPage />} />
						<Route path='/documents/:id' element={<DocumentDetailsPage />} />

						<Route path={routes.expenses.list} element={<ExpensesPage />} />
						<Route path='/expenses/:id' element={<ExpenseDetailsPage />} />

						<Route path={routes.employees} element={<EmployeesPage />} />
					</Route>
				</Route>

				{/* Redirect to login/dashboard */}
				<Route path='/' element={<Navigate to={routes.dashboard} replace />} />

				{/* 404 */}
				<Route path='*' element={<NotFound />} />
			</Routes>

			<Toaster
				position='top-center'
				containerStyle={{
					top: 'calc(env(safe-area-inset-top, 0px) + 20px)',
				}}
				toastOptions={{
					duration: 3000,
					style: {
						background: theme === 'light' ? '#FFF' : '#1C1C1C',
						color: theme === 'light' ? '#1C1C1C' : '#FFF',
						borderRadius: '8px',
						border: `1px solid ${theme === 'light' ? '#F5F7F2' : '#1C1C1C'}`,
					},
					success: {
						iconTheme: {
							primary: '#FF8438',
							secondary: '#fff',
						},
					},
					error: {
						iconTheme: {
							primary: '#EF4444',
							secondary: '#FFF',
						},
					},
				}}
			/>
		</>
	)
}

export default App
