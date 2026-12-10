import { Route, Routes } from 'react-router'
import AppLayout from './components/AppLayout.tsx'
import HomePage from './pages/HomePage.tsx'
import LoginPage from './pages/LoginPage.tsx'
import NewOrderPage from './pages/NewOrderPage.tsx'
import OrderListPage from './pages/OrderListPage.tsx'

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="orders" element={<OrderListPage />} />
        <Route path="orders/new" element={<NewOrderPage />} />
      </Route>
    </Routes>
  )
}

export default App
