import { Navigate, Outlet } from "react-router";
import { isLoggedIn } from "../api/token";

// Layout route: renders its child routes only for a logged-in user.
const RequireAuth = () =>
	isLoggedIn() ? <Outlet /> : <Navigate to="/login" replace />;

export default RequireAuth;
