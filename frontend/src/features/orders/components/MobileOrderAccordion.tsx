import { Accordion, Text } from "@mantine/core";
import { useDidUpdate } from "@mantine/hooks";
import { useRef } from "react";
import type { OrderStep } from "../types";

interface MobileOrderAccordionProps {
	steps: OrderStep[];
	/** Shown as one more section after the last step */
	review: React.ReactNode;
	active: number;
	onStepChange: (step: number) => void;
}

export default function MobileOrderAccordion({
	steps,
	review,
	active,
	onStepChange,
}: MobileOrderAccordionProps) {
	const items = useRef<(HTMLDivElement | null)[]>([]);
	const sections: OrderStep[] = [
		...steps,
		{ label: "Review your order", content: review },
	];

	// Brings the newly opened section to the top of the screen.
	useDidUpdate(() => {
		// Wait for the previous section to finish closing, or the target moves.
		setTimeout(() => {
			items.current[active]?.scrollIntoView({ behavior: "smooth" });
		}, 250);
	}, [active]);

	return (
		<Accordion
			value={String(active)}
			// null means the open section was tapped again. Leave it open.
			onChange={(value) => value !== null && onStepChange(Number(value))}
		>
			{sections.map((section, index) => (
				<Accordion.Item
					key={section.label}
					value={String(index)}
					ref={(element) => {
						items.current[index] = element;
					}}
					// Leaves room for the sticky wordmark bar
					style={{ scrollMarginTop: 64 }}
				>
					<Accordion.Control>
						<Text fw={700}>{section.label}</Text>
						{section.description && (
							<Text size="sm" c="dimmed">
								{section.description}
							</Text>
						)}
					</Accordion.Control>
					<Accordion.Panel>{section.content}</Accordion.Panel>
				</Accordion.Item>
			))}
		</Accordion>
	);
}
