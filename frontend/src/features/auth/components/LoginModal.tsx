import { Modal } from "@mantine/core";
import LoginForm from "./LoginForm.tsx";

type LoginModalProps = {
	opened: boolean;
	onClose: () => void;
};

function LoginModal({ opened, onClose }: LoginModalProps) {
	return (
		<Modal opened={opened} onClose={onClose} title="Log in">
			<LoginForm onSuccess={onClose} onCancel={onClose} />
		</Modal>
	);
}

export default LoginModal;
