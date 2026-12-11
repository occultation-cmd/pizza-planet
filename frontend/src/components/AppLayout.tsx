import { Affix, Anchor, Box, Button, Container, Group } from "@mantine/core";
import { useDisclosure, useWindowScroll } from "@mantine/hooks";
import { Link, Outlet, useLocation, useNavigate } from "react-router";
import { clearToken } from "../features/auth/api/token";
import LoginModal from "../features/auth/components/LoginModal";
import useIsLoggedIn from "../features/auth/hooks/useIsLoggedIn";

function Wordmark() {
	return (
		<Anchor
			component={Link}
			to="/"
			ff="heading"
			fz="xl"
			c="tomato.7"
			underline="never"
		>
			Pizza Planet
		</Anchor>
	);
}

// Keeps the wordmark on screen after the header has scrolled away. It is its own
// component so that scrolling doesn't re-render the whole layout.
function StickyWordmark() {
	const [{ y }] = useWindowScroll();

	if (y <= 40) return null;

	return (
		<Affix position={{ top: 0, left: 0, right: 0 }}>
			<Box
				bg="var(--mantine-color-body)"
			>
				<Container py="xs">
					<Wordmark />
				</Container>
				<Box
					h={16}
					style={{
						background:
							"repeating-conic-gradient(var(--mantine-color-tomato-7) 0 25%, #fff 0 50%) 0 0 / 16px 16px",
					}}
				/>
			</Box>
		</Affix>
	);
}

function AppLayout() {
	const [loginOpened, { open, close }] = useDisclosure(false);
	const { pathname } = useLocation();

	const loggedIn = useIsLoggedIn();

	const navigate = useNavigate();

	const handleLogout = () => {
		clearToken();
		navigate("/");
	};

	return (
		<>
			<Container component="header" py="sm">
				<Group justify="space-between">
					<Wordmark />

					<Group component="nav">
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
				</Group>
			</Container>

			{/* Checkerboard "tablecloth" strip, see docs/design.md */}
			<Box
				h={16}
				style={{
					background:
						"repeating-conic-gradient(var(--mantine-color-tomato-7) 0 25%, #fff 0 50%) 0 0 / 16px 16px",
				}}
			/>

			<StickyWordmark />

			<Container component="main" py="xl">
				<Outlet />
			</Container>

			<LoginModal opened={loginOpened} onClose={close} />
		</>
	);
}

export default AppLayout;
