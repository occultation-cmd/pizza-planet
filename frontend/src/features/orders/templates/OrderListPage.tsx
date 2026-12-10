import {
	Alert,
	Button,
	Container,
	Flex,
	Loader,
	Table,
	Text,
	Title,
} from "@mantine/core";
import useFetchOrders from "../hooks/useFetchOrders";

// The API's timestamps are UTC but lack the "Z" that says so.
const formatTimestamp = (timestamp: string) =>
	new Date(`${timestamp}Z`).toLocaleString();

function OrderListPage() {
	const { orders, loading, errorMessage } = useFetchOrders();

	const renderOrders = () => {
		if (loading) return <Loader />;
		if (errorMessage) return <Alert color="red">{errorMessage}</Alert>;
		if (orders.length === 0) return <Text c="dimmed">No orders yet.</Text>;

		return (
			<Table.ScrollContainer minWidth={500}>
				<Table striped>
					<Table.Thead>
						<Table.Tr>
							<Table.Th>Order</Table.Th>
							<Table.Th>Table</Table.Th>
							<Table.Th>Flavor</Table.Th>
							<Table.Th>Crust</Table.Th>
							<Table.Th>Size</Table.Th>
							<Table.Th>Placed</Table.Th>
						</Table.Tr>
					</Table.Thead>
					<Table.Tbody>
						{orders.map((order) => (
							<Table.Tr key={order.Order_ID}>
								<Table.Td>{order.Order_ID}</Table.Td>
								<Table.Td>{order.Table_No}</Table.Td>
								<Table.Td>{order.Flavor}</Table.Td>
								<Table.Td>{order.Crust}</Table.Td>
								<Table.Td>{order.Size}</Table.Td>
								<Table.Td>{formatTimestamp(order.Timestamp)}</Table.Td>
							</Table.Tr>
						))}
					</Table.Tbody>
				</Table>
			</Table.ScrollContainer>
		);
	};

	return (
		<Container size="lg">
			<Flex justify={"space-between"} mb="md">
				<Title order={1}>Order List</Title>
				<Button component="a" href="/orders/new">
					New Order
				</Button>
			</Flex>

			{renderOrders()}
		</Container>
	);
}

export default OrderListPage;
