import { Container, Flex, Title } from "@mantine/core";
import { useLocation, useNavigate } from "react-router";
import LoginForm from "../components/LoginForm.tsx";

function LoginPage() {
	const navigate = useNavigate();
	const location = useLocation();
	// RequireAuth stores where the user was headed before being sent here.
	const from: string = location.state?.from?.pathname ?? "/";

	return (
		<Container size="500">
			<Flex direction="column" gap="md">
				<Title order={1}>Log in</Title>

				<LoginForm onSuccess={() => navigate(from, { replace: true })} />
			</Flex>
		</Container>
	);
}

export default LoginPage;
