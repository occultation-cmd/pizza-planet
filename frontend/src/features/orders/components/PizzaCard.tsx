import { ActionIcon, Card, Text, Tooltip, UnstyledButton } from "@mantine/core";
import { InfoIcon } from "@phosphor-icons/react";
import type { PizzaStyle, PizzaToppings } from "../types";
import PizzaPicture from "./PizzaPicture";

interface PizzaCardProps {
	pizza: PizzaStyle;
	onClick: (pizza: PizzaToppings) => void;
}

export default function PizzaCard({ pizza, onClick }: PizzaCardProps) {
	return (
		<Card
			shadow="sm"
			padding="lg"
			withBorder
			h="100%"
			// Fills the card when a neighbor in the row has a longer name
			bg="#e8d5b7"
			style={{
				cursor: "pointer",
				position: "relative",
			}}
		>
			{/* Covers the whole card, so the card works with a keyboard too */}
			<UnstyledButton
				className="mantine-focus-auto"
				aria-label={`Choose ${pizza.name}`}
				onClick={() => onClick(pizza.value)}
				style={{ position: "absolute", inset: 0, zIndex: 1 }}
			/>
			<Card.Section>
				<PizzaPicture
					src={pizza.image}
					// Two cards per row, three from 75em
					sizes="(min-width: 75em) 300px, (min-width: 48em) 450px, calc(50vw - 40px)"
					style={{ aspectRatio: "1" }}
				/>
			</Card.Section>
			<Card.Section px="sm">
				<Text size="md" fw="bold">
					{pizza.name}
				</Text>
				{/* Phones show two cards across, with no room for the description */}
				<Text size="md" visibleFrom="sm">
					{pizza.description}
				</Text>
			</Card.Section>
			{pizza.description && (
				<Tooltip
					label={pizza.description}
					multiline
					w={220}
					withArrow
					position="top-end"
					// Phones have no hover, so also open on tap
					events={{ hover: true, focus: true, touch: true }}
				>
					<ActionIcon
						variant="subtle"
						radius="xl"
						// Wider screens print the description on the card instead
						hiddenFrom="sm"
						// Sits in the corner, partly inside the card's padding
						mt="auto"
						ml="auto"
						mr={-12}
						mb={-12}
						aria-label={`About ${pizza.name}`}
						style={{
							position: "absolute",
							bottom: "10px",
							right: "14px",
							zIndex: 2,
						}}
					>
						<InfoIcon size={22} />
					</ActionIcon>
				</Tooltip>
			)}
		</Card>
	);
}
