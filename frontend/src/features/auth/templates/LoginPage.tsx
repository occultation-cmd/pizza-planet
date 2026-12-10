import { Container, Flex, Title } from "@mantine/core";
import { useNavigate } from "react-router";
import LoginForm from "../components/LoginForm.tsx";

function LoginPage() {
	const navigate = useNavigate();

	return (
		<Container size="500">
			<Flex direction="column" gap="md">
				<Title order={1}>Log in</Title>

				<LoginForm onClose={() => navigate("/")} />
			</Flex>
		</Container>
	);
}

export default LoginPage;
