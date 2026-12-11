import { Anchor, Container, Stack, Text, Title } from "@mantine/core";
import { Link } from "react-router";

export default function NotFoundPage() {
	return (
		<Container size="sm">
			<Stack gap="md">
				<Title order={1}>Page not found</Title>
				<Text>We couldn't find that page.</Text>
				<Anchor component={Link} to="/">
					Back to the home page
				</Anchor>
			</Stack>
		</Container>
	);
}
