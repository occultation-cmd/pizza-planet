import { ActionIcon, Card, Text, Tooltip } from "@mantine/core";
import { InfoIcon } from "@phosphor-icons/react";
import type { PizzaStyle, PizzaToppings } from "../types";
import PizzaPicture from "./PizzaPicture";

interface PizzaButtonProps {
	pizza: PizzaStyle;
	onClick: (pizza: PizzaToppings) => void;
}

export default function PizzaCard({ pizza, onClick }: PizzaButtonProps) {
	return (
		<Card
			shadow="sm"
			padding="lg"
			withBorder
			h="100%"
			// Fills the card when a neighbor in the row has a longer name
			bg="#e8d5b7"
			onClick={() => onClick(pizza.value)}
			style={{
				cursor: "pointer",
				position: "relative",
			}}
		>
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
						// Reading about a pizza shouldn't select it
						onClick={(event) => event.stopPropagation()}
						style={{ position: "absolute", bottom: "10px", right: "14px" }}
					>
						<InfoIcon size={22} />
					</ActionIcon>
				</Tooltip>
			)}
		</Card>
	);
}
