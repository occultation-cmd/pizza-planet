import { Modal } from "@mantine/core";
import LoginForm from "./LoginForm.tsx";

type LoginModalProps = {
	opened: boolean;
	onClose: () => void;
	// Called after a successful login, before the dialog closes.
	onSuccess?: () => void;
};

function LoginModal({ opened, onClose, onSuccess }: LoginModalProps) {
	return (
		<Modal opened={opened} onClose={onClose} title="Log in">
			<LoginForm
				onSuccess={() => {
					onSuccess?.();
					onClose();
				}}
				onCancel={onClose}
			/>
		</Modal>
	);
}

export default LoginModal;
