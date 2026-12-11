import {
	Alert,
	Button,
	Flex,
	Group,
	LoadingOverlay,
	PasswordInput,
	TextInput,
} from "@mantine/core";
import { useState } from "react";
import { Link } from "react-router";
import { toErrorMessage } from "../../../utils/errorMessage";
import { login } from "../api/login";
import { hasCredentials } from "../validation";

interface LoginFormProps {
	onSuccess?: () => void;
	onCancel?: () => void;
}

const LoginForm = ({ onSuccess, onCancel }: LoginFormProps) => {
	const [username, setUsername] = useState<string>("");
	const [password, setPassword] = useState<string>("");
	const [submitting, setSubmitting] = useState<boolean>(false);
	const [errorMessage, setErrorMessage] = useState<string>("");

	const onPasswordKeyDown = (event: React.KeyboardEvent) => {
		if (event.key === "Enter") {
			onSubmit();
		}
	};

	const handleUsernameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		setUsername(event.currentTarget.value);
		setErrorMessage("");
	};

	const handlePasswordChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		setPassword(event.currentTarget.value);
		setErrorMessage("");
	};

	const onSubmit = async () => {
		if (!hasCredentials(username, password)) {
			setErrorMessage("Please fill the form");
			return;
		}

		setErrorMessage("");
		setSubmitting(true);

		try {
			await login({ username, password });
			onSuccess?.();
		} catch (error: unknown) {
			console.log("error", error);
			setErrorMessage(toErrorMessage(error));
		} finally {
			setSubmitting(false);
		}
	};

	return (
		<Flex direction="column" gap="md" pos="relative">
			<LoadingOverlay visible={submitting} />

			{errorMessage && <Alert color="red">{errorMessage}</Alert>}

			<TextInput
				label="Username"
				value={username}
				onChange={handleUsernameChange}
				disabled={submitting}
				error={!!errorMessage}
			/>
			<PasswordInput
				label="Password"
				value={password}
				onChange={handlePasswordChange}
				onKeyDown={onPasswordKeyDown}
				disabled={submitting}
				error={!!errorMessage}
			/>


			<Group justify="flex-end" >
				<Button onClick={onSubmit} disabled={submitting}>
					Login
				</Button>
				{/* In a dialog, Cancel just closes it; on the login page it goes home. */}
				{onCancel ? (
					<Button variant="light" onClick={onCancel} disabled={submitting}>
						Cancel
					</Button>
				) : (
					<Button component={Link} to="/" variant="light" disabled={submitting}>
						Cancel
					</Button>
				)}
			</Group>
		</Flex>
	);
};

export default LoginForm;
