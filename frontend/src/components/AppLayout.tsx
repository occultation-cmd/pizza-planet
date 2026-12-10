import { Anchor, Button, Container, Group } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { Link, Outlet, useLocation, useNavigate } from "react-router";
import { clearToken, isLoggedIn } from "../features/auth/api/token";
import LoginModal from "../features/auth/components/LoginModal";

function AppLayout() {
	const [loginOpened, { open, close }] = useDisclosure(false);
	const { pathname } = useLocation();

	const loggedIn = isLoggedIn();

	const navigate = useNavigate();

	const handleLogout = () => {
		clearToken();
		navigate("/");
	};

	console.log("isLoggedIn", loggedIn);

	return (
		<Container py="md">
			<Group component="nav" justify="space-between" mb="xl">
				<Group>
					<Anchor component={Link} to="/">
						Home
					</Anchor>
					{loggedIn && (
						<>
							<Anchor component={Link} to="/orders/new">
								New Order
							</Anchor>
							<Anchor component={Link} to="/orders">
								Order List
							</Anchor>
						</>
					)}
				</Group>
				{/* The login page already shows the form, so no dialog there. */}
				{pathname !== "/login" && !loggedIn && (
					<Button onClick={open}>Log in</Button>
				)}

				{loggedIn && (
					<Button onClick={handleLogout} variant="subtle">
						Log out
					</Button>
				)}
			</Group>

			<Outlet />

			<LoginModal opened={loginOpened} onClose={close} />
		</Container>
	);
}

export default AppLayout;
