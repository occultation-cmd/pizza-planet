import { Route, Routes } from "react-router";
import AppLayout from "./components/AppLayout.tsx";
import NotFoundPage from "./components/NotFoundPage.tsx";
import RequireAuth from "./features/auth/components/RequireAuth.tsx";
import LoginPage from "./features/auth/templates/LoginPage.tsx";
import HomePage from "./features/home/templates";
import NewOrderPage from "./features/orders/templates/NewOrderPage.tsx";
import OrderListPage from "./features/orders/templates/OrderListPage.tsx";

function App() {
	return (
		<Routes>
			<Route element={<AppLayout />}>
				<Route index element={<HomePage />} />
				<Route path="login" element={<LoginPage />} />
				<Route element={<RequireAuth />}>
					<Route path="orders" element={<OrderListPage />} />
					<Route path="orders/new" element={<NewOrderPage />} />
				</Route>
				<Route path="*" element={<NotFoundPage />} />
			</Route>
		</Routes>
	);
}

export default App;
