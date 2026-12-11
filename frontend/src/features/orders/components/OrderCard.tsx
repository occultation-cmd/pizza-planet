import { Badge, Box, Button, Card, Group, Text } from "@mantine/core";
import { TrashIcon } from "@phosphor-icons/react";
import type { Order } from "../api/orders";
import { CRUSTS, PIZZAS, SIZES } from "../data";
import { formatTimestamp } from "../format";
import PizzaPicture from "./PizzaPicture";

interface OrderCardProps {
	order: Order;
	cancelOrder: (order: Order) => void;
		deleting: boolean;	
	disabled: boolean;	
	isNew: boolean;
}

// Styled like a diner ticket, see docs/design.md
export default function OrderCard({
	order,
	cancelOrder,
	deleting,
	disabled,
	isNew,
}: OrderCardProps) {
	// Older orders may have values that aren't on the menu.
	const pizza = PIZZAS.find((option) => option.value === order.Flavor);
	const crust =
		CRUSTS.find((option) => option.value === order.Crust)?.label ?? order.Crust;
	const size =
		SIZES.find((option) => option.value === order.Size)?.label ?? order.Size;

	return (
		<Card padding="md" h="100%" bg={isNew ? "mustard.3" : "#e8d5b7"}>
			<Group justify="space-between">
				<Text ff="heading" fz="lg">
					Order #{order.Order_ID}
				</Text>
				<Badge color="mustard.5" c="black" size="lg">
					Table {order.Table_No}
				</Badge>
			</Group>

			<Box my="sm" style={{ borderTop: "2px dashed currentColor" }} />

			<Group wrap="nowrap" align="flex-start" mb="md">
				{pizza && (
					<PizzaPicture
						src={pizza.image}
						sizes="80px"
						radius="md"
						w={80}
						h={80}
					/>
				)}
				<div>
					<Text fw={700}>{pizza?.name ?? order.Flavor}</Text>
					<Text size="sm">
						{size}, {crust} crust
					</Text>
					<Text size="sm" c="dimmed">
						{formatTimestamp(order.Timestamp)}
					</Text>
				</div>
			</Group>

			<Button
				// Lines the buttons up across a row of cards
				mt="auto"
				variant="outline"
				color="tomato"
				leftSection={<TrashIcon />}
				loading={deleting}
				disabled={disabled}
				onClick={() => cancelOrder(order)}
			>
				Cancel order
			</Button>
		</Card>
	);
}
