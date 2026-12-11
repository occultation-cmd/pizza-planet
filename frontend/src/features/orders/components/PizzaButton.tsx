import { Flex, Text, UnstyledButton } from "@mantine/core";
import type { PizzaStyle, PizzaToppings } from "../types";
import PizzaPicture from "./PizzaPicture";

interface PizzaButtonProps {
	pizza: PizzaStyle;
	onClick: (pizza: PizzaToppings) => void;
}

export default function PizzaButton({ pizza, onClick }: PizzaButtonProps) {
	return (
		<UnstyledButton onClick={() => onClick(pizza.value)}>
			<Flex align="center" gap="lg">
				<PizzaPicture
					src={pizza.image}
					sizes="150px"
					radius="md"
					h={150}
					w={150}
				/>
				<Text>{pizza.name}</Text>
			</Flex>
		</UnstyledButton>
	);
}