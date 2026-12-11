import {
	Alert,
	Button,
	CloseButton,
	Container,
	Flex,
	Group,
	Loader,
	Modal,
	SimpleGrid,
	Text,
	TextInput,
	Title,
} from "@mantine/core";
import { useDisclosure, useMediaQuery } from "@mantine/hooks";
import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router";
import toast from "react-hot-toast";
import { deleteOrder, type Order } from "../api/orders";
import OrderCard from "../components/OrderCard";
import { PIZZAS } from "../data";
import useFetchOrders from "../hooks/useFetchOrders";
import { searchOrders } from "../search";

function OrderListPage() {
	const { orders, loading, errorMessage, refetch } = useFetchOrders();
	const [deletingId, setDeletingId] = useState<number>();
	const [deleteError, setDeleteError] = useState("");
	// Kept after the dialog closes, so its text doesn't vanish as it fades out.
	const [selectedOrder, setSelectedOrder] = useState<Order>();
	const [confirmOpened, { open: openConfirm, close: closeConfirm }] =
		useDisclosure(false);


	// Set by NewOrderPage after placing an order
	const location = useLocation();
	const navigate = useNavigate();
	const newOrderId: number | undefined = location.state?.newOrderId;
	// Undefined while loading, and once the order has been cancelled
	const newOrder = orders.find((order) => order.Order_ID === newOrderId);

	const dismissBanner = () =>
		navigate(location.pathname, { replace: true, state: null });

	// So that a new order is right under the banner
	const newestFirst = orders.toSorted((a, b) => b.Order_ID - a.Order_ID);

	const [query, setQuery] = useState("");
	const matchingOrders = searchOrders(newestFirst, query);
	// On phones the search box gets its own row, below the title and button.
	const isMobile = useMediaQuery("(max-width: 47.99em)", false, {
		getInitialValueInEffect: false,
	});

	const pizzaName = (order?: Order) =>
		PIZZAS.find((pizza) => pizza.value === order?.Flavor)?.name ??
		order?.Flavor;

	const askToCancel = (order: Order) => {
		setSelectedOrder(order);
		openConfirm();
	};

	const confirmCancel = () => {
		closeConfirm();
		if (selectedOrder) cancelOrder(selectedOrder.Order_ID);
	};

	const cancelOrder = async (orderId: number) => {
		setDeletingId(orderId);
		setDeleteError("");

		try {
			await deleteOrder(orderId);
			toast.success("Order cancelled!");
		} catch (error: unknown) {
			setDeleteError(error instanceof Error ? error.message : "Unknown error");
		} finally {
			setDeletingId(undefined);
			// Also after a failure: the order may already be gone.
			refetch();
		}
	};

	const renderOrders = () => {
		// Only on the first load, so the cards stay put while it refreshes.
		if (loading && orders.length === 0) return <Loader />;
		if (errorMessage) return <Alert color="red">{errorMessage}</Alert>;
		if (orders.length === 0) return <Text c="dimmed">No orders yet.</Text>;

		if (matchingOrders.length === 0) {
			return <Text c="dimmed">No orders match “{query}”.</Text>;
		}

		return (
			<SimpleGrid cols={{ base: 1, sm: 2, md: 3 }}>
				{matchingOrders.map((order) => (
					<OrderCard
						key={order.Order_ID}
						order={order}
						cancelOrder={askToCancel}
						deleting={deletingId === order.Order_ID}
						disabled={deletingId !== undefined}
						isNew={order.Order_ID === newOrderId}
					/>
				))}
			</SimpleGrid>
		);
	};

	return (
		<Container size="lg">
			<Flex
				justify="space-between"
				align="center"
				wrap="wrap"
				gap="sm"
				mb="md"
			>
				<Title order={1}>Order List</Title>
				<TextInput
					aria-label="Search orders"
					placeholder="Search orders"
					value={query}
					onChange={(event) => setQuery(event.currentTarget.value)}
					leftSection={<MagnifyingGlassIcon />}
					rightSection={
						query && (
							<CloseButton
								aria-label="Clear search"
								onClick={() => setQuery("")}
							/>
						)
					}
					w={isMobile ? "100%" : 240}
					style={{ order: isMobile ? 1 : 0 }}
				/>
				<Button component="a" href="/orders/new">
					New Order
				</Button>
			</Flex>

			{newOrder && (
				<Alert
					bg="mustard.5"
					color="black"
					mb="md"
					title="Order up!"
					withCloseButton
					closeButtonLabel="Dismiss"
					onClose={dismissBanner}
					styles={{
						title: {
							fontFamily: "var(--mantine-font-family-headings)",
							fontSize: "var(--mantine-font-size-xl)",
							fontWeight: 400,
						},
					}}
				>
					Order #{newOrder.Order_ID}, {pizzaName(newOrder)} for table{" "}
					{newOrder.Table_No}, is in.
				</Alert>
			)}

			{deleteError && (
				<Alert color="red" mb="md">
					{deleteError}
				</Alert>
			)}

			{renderOrders()}

			<Modal
				opened={confirmOpened}
				onClose={closeConfirm}
				title="Cancel this order?"
				centered
			>
				<Text mb="lg">
					Order {selectedOrder?.Order_ID}: {pizzaName(selectedOrder)} for table{" "}
					{selectedOrder?.Table_No}. This can't be undone.
				</Text>
				<Group justify="flex-end">
					<Button variant="default" onClick={closeConfirm}>
						Keep order
					</Button>
					<Button color="tomato" onClick={confirmCancel}>
						Cancel order
					</Button>
				</Group>
			</Modal>
		</Container>
	);
}

export default OrderListPage;
