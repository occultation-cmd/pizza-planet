import { Flex, Image, Text, UnstyledButton } from "@mantine/core";
import type { PizzaStyle, PizzaToppings } from "../types";

interface PizzaButtonProps {
	pizza: PizzaStyle;
	onClick: (pizza: PizzaToppings) => void;
}

export default function PizzaButton({ pizza, onClick }: PizzaButtonProps) {
	return (
		<UnstyledButton onClick={() => onClick(pizza.value)}>
			<Flex align="center" gap="lg">
				<Image src={pizza.image} radius="md" h={150} w={150} />
				<Text>{pizza.name}</Text>
			</Flex>
		</UnstyledButton>
	);
}
