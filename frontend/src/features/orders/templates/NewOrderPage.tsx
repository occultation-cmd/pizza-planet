import {
	Alert,
	Button,
	Container,
	DataList,
	Grid,
	Group,
	NativeSelect,
	SegmentedControl,
	Text,
	Title,
} from "@mantine/core";
import { useDisclosure, useMediaQuery } from "@mantine/hooks";
import { useState } from "react";
import { useNavigate } from "react-router";
import { toErrorMessage } from "../../../utils/errorMessage";
import { ApiError } from "../../../utils/fetchRequest";
import LoginModal from "../../auth/components/LoginModal";
import { createOrder } from "../api/orders";
import DesktopOrderStepper from "../components/DesktopOrderStepper";
import MobileOrderAccordion from "../components/MobileOrderAccordion";
import PizzaCard from "../components/PizzaCard";
import { CRUSTS, PIZZAS, SIZES, TABLES } from "../data";
import { crustName, pizzaName, sizeName } from "../menu";
import { missingSelections, nextStepIndex, toNewOrder } from "../orderDraft";
import type { OrderStep, PizzaCrust, PizzaSize, PizzaToppings } from "../types";

function NewOrderPage() {
	const [table, setTable] = useState<number>();
	const [toppings, setToppings] = useState<PizzaToppings>();
	const [size, setSize] = useState<PizzaSize>();
	const [crust, setCrust] = useState<PizzaCrust>();

	const [active, setActive] = useState(0);
	const [submitting, setSubmitting] = useState(false);
	const [errorMessage, setErrorMessage] = useState("");
	const [loginOpened, { open: openLogin, close: closeLogin }] =
		useDisclosure(false);
	const navigate = useNavigate();

	// Read on the first render, so phones never flash the desktop layout.
	const isMobile = useMediaQuery("(max-width: 47.99em)", false, {
		getInitialValueInEffect: false,
	});

	const nextStep = () => {
		setErrorMessage("");
		// Step 4 is the review.
		setActive((current) => nextStepIndex(current, 4));
	};

	// const prevStep = () =>
	// 	setActive((current) => (current > 0 ? current - 1 : current));

	const handleTableSelection = (
		event: React.ChangeEvent<HTMLSelectElement>,
	) => {
		setTable(Number(event.currentTarget.value));
		nextStep();
	};

	const handlePizzaSelection = (pizza: PizzaToppings) => {
		setToppings(pizza);
		nextStep();
	};

	const handleCrustSelection = (pizzaCrust: PizzaCrust) => {
		setCrust(pizzaCrust);
		nextStep();
	};

	const handleSizeSelection = (pizzaSize: PizzaSize) => {
		setSize(pizzaSize);
		nextStep();
	};

	const resetOrder = () => {
		setTable(undefined);
		setToppings(undefined);
		setCrust(undefined);
		setSize(undefined);
		setErrorMessage("");
		setActive(0);
	};

	const handleOrder = async () => {
		const draft = { table, toppings, crust, size };
		const order = toNewOrder(draft);

		if (!order) {
			const missing = missingSelections(draft);
			setErrorMessage(`Still needed: ${missing.join(", ")}.`);
			return;
		}

		setErrorMessage("");
		setSubmitting(true);

		try {
			const placed = await createOrder(order);
			// The order list announces the order with this number.
			navigate("/orders", { state: { newOrderId: placed.Order_ID } });
		} catch (error: unknown) {
			if (error instanceof ApiError && error.status === 401) {
				// Logging in from a dialog keeps the selections on this page.
				setErrorMessage("Please log in, then place your order again.");
				openLogin();
			} else {
				setErrorMessage(toErrorMessage(error));
			}
		} finally {
			setSubmitting(false);
		}
	};

	const renderNext = (disabled = false) => (
		<Group justify="flex-end" mt="md">
			<Button onClick={nextStep} disabled={disabled}>
				Next
			</Button>
		</Group>
	);

	const pickedPizza = pizzaName(toppings);
	const pickedCrust = crustName(crust);
	const pickedSize = sizeName(size);

	const steps: OrderStep[] = [
		{
			label: "Select your table",
			description: table ? `Table ${table}` : undefined,
			content: (
				<>
					<NativeSelect
						label="Table number"
						name="table"
						data={[
							{ label: "Choose a table", value: "", disabled: true },
							...TABLES,
						]}
						value={table ? String(table) : ""}
						onChange={handleTableSelection}
					/>
					{renderNext(!table)}
				</>
			),
		},
		{
			label: "Pick your pizza",
			description: pickedPizza,
			content: (
				<>
					<Grid>
						{PIZZAS.map((pizza) => (
							<Grid.Col span={{ base: 6, lg: 4 }} key={pizza.value}>
								<PizzaCard pizza={pizza} onClick={handlePizzaSelection} />
							</Grid.Col>
						))}
					</Grid>
					{renderNext(!toppings)}
				</>
			),
		},
		{
			label: "Select your crust",
			description: pickedCrust && `${pickedCrust} crust`,
			content: (
				<>
					<div>
						{!isMobile && (
							<Text size="xl" fw="bold" mb="md" ml="md">
								<label htmlFor="pizza-crust">Crust</label>
							</Text>
						)}

						<SegmentedControl<PizzaCrust>
							// "" selects nothing. With undefined, Mantine selects the first option.
							value={crust ?? ("" as PizzaCrust)}
							id="pizza-crust"
							onChange={handleCrustSelection}
							size="lg"
							data={CRUSTS}
							orientation={isMobile ? "vertical" : "horizontal"}
							fullWidth={isMobile}
						/>
					</div>
					{renderNext(!crust)}
				</>
			),
		},
		{
			label: "Choose your size",
			description: pickedSize,
			content: (
				<>
					<div>
						{!isMobile && (
							<Text size="xl" fw="bold" mb="md" ml="md">
								<label htmlFor="pizza-size">Size</label>
							</Text>
						)}
						<SegmentedControl<PizzaSize>
							value={size ?? ("" as PizzaSize)}
							id="pizza-size"
							onChange={handleSizeSelection}
							size="lg"
							data={SIZES}
							orientation={isMobile ? "vertical" : "horizontal"}
							fullWidth={isMobile}
						/>
					</div>
					{renderNext(!size)}
				</>
			),
		},
	];

	const review = (
		<>
			<Text fw="bold" size="xl">
				Your Pizza:
			</Text>
			<DataList mb="md">
				<DataList.Item>
					<DataList.ItemLabel>Table</DataList.ItemLabel>
					<DataList.ItemValue fw="bold">{table}</DataList.ItemValue>
				</DataList.Item>
				<DataList.Item>
					<DataList.ItemLabel>Pizza</DataList.ItemLabel>
					<DataList.ItemValue fw="bold">{pickedPizza}</DataList.ItemValue>
				</DataList.Item>
				<DataList.Item>
					<DataList.ItemLabel>Crust</DataList.ItemLabel>
					<DataList.ItemValue fw="bold">{pickedCrust}</DataList.ItemValue>
				</DataList.Item>
				<DataList.Item>
					<DataList.ItemLabel>Size</DataList.ItemLabel>
					<DataList.ItemValue fw="bold">{pickedSize}</DataList.ItemValue>
				</DataList.Item>
			</DataList>

			{errorMessage && (
				<Alert color="red" mb="md">
					{errorMessage}
				</Alert>
			)}

			<Group>
				<Button onClick={handleOrder} loading={submitting}>
					Order Now
				</Button>
				<Button
					variant="outline"
					color="tomato"
					onClick={resetOrder}
					disabled={submitting}
				>
					Cancel
				</Button>
			</Group>
		</>
	);

	const OrderLayout = isMobile ? MobileOrderAccordion : DesktopOrderStepper;

	return (
		<Container size="lg">
			<Title order={1}>New Order</Title>

			<OrderLayout
				steps={steps}
				review={review}
				active={active}
				onStepChange={setActive}
			/>

			<LoginModal opened={loginOpened} onClose={closeLogin} />
		</Container>
	);
}

export default NewOrderPage;
