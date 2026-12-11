import { Navigate, Outlet, useLocation } from "react-router";
import { isLoggedIn } from "../api/token";

// Layout route: renders its child routes only for a logged-in user.
const RequireAuth = () => {
	const location = useLocation();
	return isLoggedIn() ? (
		<Outlet />
	) : (
		<Navigate to="/login" replace state={{ from: location }} />
	);
};

export default RequireAuth;
