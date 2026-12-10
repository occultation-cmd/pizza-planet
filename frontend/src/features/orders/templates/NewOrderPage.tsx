import {
	Alert,
	Button,
	Container,
	DataList,
	Group,
	NativeSelect,
	SegmentedControl,
	Stack,
	Stepper,
	Text,
	Title,
} from "@mantine/core";
import { useDisclosure, useMediaQuery } from "@mantine/hooks";
import { useState } from "react";
import { useNavigate } from "react-router";
import { ApiError } from "../../../utils/fetchRequest";
import LoginModal from "../../auth/components/LoginModal";
import { createOrder } from "../api/orders";
import PizzaButton from "../components/PizzaButton";
import type {
	PizzaCrust,
	PizzaSize,
	PizzaStyle,
	PizzaToppings,
} from "../types";

const TABLES = ["1", "2", "3", "4", "5"];

const PIZZAS: PizzaStyle[] = [
	{ name: "Cheese", image: "/pizza_default.jpg", value: "CHEESE" },
	{ name: "Beef - Normal", image: "/pizza_default.jpg", value: "BEEF-NORMAL" },
	{
		name: "Chicken Fajita",
		image: "/pizza_default.jpg",
		value: "CHICKEN-FAJITA",
	},
	{ name: "Pepperoni", image: "/pizza_default.jpg", value: "PEPPERONI" },
];

function NewOrderPage() {
	const [table, setTable] = useState<number>(1);
	const [toppings, setToppings] = useState<PizzaToppings>();
	const [size, setSize] = useState<PizzaSize>();
	const [crust, setCrust] = useState<PizzaCrust>();

	const [active, setActive] = useState(0);
	const [submitting, setSubmitting] = useState(false);
	const [errorMessage, setErrorMessage] = useState("");
	const [loginOpened, { open: openLogin, close: closeLogin }] =
		useDisclosure(false);
	const navigate = useNavigate();

	const isMobile = useMediaQuery("(max-width: 47.99em)");

	const nextStep = () => {
		setErrorMessage("");
		setActive((current) => (current < 4 ? current + 1 : current));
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

	const handleOrder = async () => {
		if (!table || !toppings || !crust || !size) {
			const missing = [
				!table && "table",
				!toppings && "pizza",
				!crust && "crust",
				!size && "size",
			].filter(Boolean);
			setErrorMessage(`Still needed: ${missing.join(", ")}.`);
			return;
		}

		setErrorMessage("");
		setSubmitting(true);

		try {
			await createOrder({
				Table_No: table,
				Flavor: toppings,
				Crust: crust,
				Size: size,
			});
			navigate("/orders");
		} catch (error: unknown) {
			if (error instanceof ApiError && error.status === 401) {
				// Logging in from a dialog keeps the selections on this page.
				setErrorMessage("Please log in, then place your order again.");
				openLogin();
			} else {
				setErrorMessage(
					error instanceof Error ? error.message : "Unknown error",
				);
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

	return (
		<Container size="lg">
			<Title order={1}>New Order</Title>

			<Stepper
				active={active}
				onStepClick={setActive}
				orientation={isMobile ? "vertical" : "horizontal"}
			>
				<Stepper.Step
					label="Select your table"
					description={table && `Table ${table}`}
				>
					<NativeSelect
						label="Select your table"
						name="table"
						data={TABLES}
						value={String(table)}
						onChange={handleTableSelection}
					/>
					{renderNext()}
				</Stepper.Step>
				<Stepper.Step label="Pick your pizza" description={toppings}>
					Step 2 content: Pick your pizza
					<Stack align="stretch" justify="center" gap="md">
						{PIZZAS.map((pizza) => (
							<PizzaButton
								pizza={pizza}
								key={pizza.value}
								onClick={handlePizzaSelection}
							/>
						))}
					</Stack>
					{renderNext(!toppings)}
				</Stepper.Step>
				<Stepper.Step
					label="Select your crust"
					description={crust && `${crust} Crust`}
				>
					<div>
						<Text size="md">
							<label htmlFor="pizza-crust">Crust</label>
						</Text>
						<SegmentedControl<PizzaCrust>
							// "" selects nothing. With undefined, Mantine selects the first option.
							value={crust ?? ("" as PizzaCrust)}
							id="pizza-crust"
							onChange={handleCrustSelection}
							size="lg"
							data={[
								{ label: "Normal", value: "NORMAL" },
								{ label: "Thin", value: "THIN" },
								{ label: "Stuffed", value: "STUFFED" },
								{ label: "Grandma", value: "GRANDMA" },
							]}
						/>
					</div>
					{renderNext(!crust)}
				</Stepper.Step>
				<Stepper.Step label="Choose your size" description={size}>
					<div>
						<Text size="md">
							<label htmlFor="pizza-size">Size</label>
						</Text>
						<SegmentedControl<PizzaSize>
							value={size ?? ("" as PizzaSize)}
							id="pizza-size"
							onChange={handleSizeSelection}
							size="lg"
							data={[
								{ label: "Small", value: "S" },
								{ label: "Medium", value: "M" },
								{ label: "Large", value: "L" },
								{ label: "Extra Large", value: "XL" },
							]}
						/>
					</div>
					{renderNext(!size)}
				</Stepper.Step>
				<Stepper.Completed>
					<Text>
						Your Pizza:
						<DataList>
							<DataList.Item>
								<DataList.ItemLabel>Table</DataList.ItemLabel>
								<DataList.ItemValue>{table}</DataList.ItemValue>
							</DataList.Item>
							<DataList.Item>
								<DataList.ItemLabel>Pizza</DataList.ItemLabel>
								<DataList.ItemValue>{toppings}</DataList.ItemValue>
							</DataList.Item>
							<DataList.Item>
								<DataList.ItemLabel>Crust</DataList.ItemLabel>
								<DataList.ItemValue>{crust}</DataList.ItemValue>
							</DataList.Item>
							<DataList.Item>
								<DataList.ItemLabel>Size</DataList.ItemLabel>
								<DataList.ItemValue>{size}</DataList.ItemValue>
							</DataList.Item>
						</DataList>
					</Text>

					{errorMessage && (
						<Alert color="red" mb="md">
							{errorMessage}
						</Alert>
					)}

					<Group>
						<Button onClick={handleOrder} loading={submitting}>
							Order Now
						</Button>
						<Button variant="secondary">Cancel</Button>
					</Group>
				</Stepper.Completed>
			</Stepper>

			<LoginModal opened={loginOpened} onClose={closeLogin} />
		</Container>
	);
}

export default NewOrderPage;
