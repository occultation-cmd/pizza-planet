import { Stepper } from "@mantine/core";
import type { OrderStep } from "../types";

interface DesktopOrderStepperProps {
	steps: OrderStep[];
	/** Shown after the last step */
	review: React.ReactNode;
	active: number;
	onStepChange: (step: number) => void;
}

export default function DesktopOrderStepper({
	steps,
	review,
	active,
	onStepChange,
}: DesktopOrderStepperProps) {
	return (
		<Stepper active={active} onStepClick={onStepChange}>
			{steps.map((step) => (
				<Stepper.Step
					key={step.label}
					label={step.label}
					description={step.description}
				>
					{step.content}
				</Stepper.Step>
			))}
			<Stepper.Completed>{review}</Stepper.Completed>
		</Stepper>
	);
}
