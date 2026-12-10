import { Route, Routes } from "react-router";
import AppLayout from "./components/AppLayout.tsx";
import RequireAuth from "./features/auth/components/RequireAuth.tsx";
import LoginPage from "./features/auth/templates/LoginPage.tsx";
import NewOrderPage from "./features/orders/templates/NewOrderPage.tsx";
import OrderListPage from "./features/orders/templates/OrderListPage.tsx";
import HomePage from "./pages/HomePage.tsx";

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
			</Route>
		</Routes>
	);
}

export default App;
