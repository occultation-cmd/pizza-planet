import {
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
import { useState } from "react";
import PizzaButton from "../components/PizzaButton";
import type {
	PizzaCrust,
	PizzaSize,
	PizzaStyle,
	PizzaToppings,
} from "../types";

const TABLES = ["1", "2", "3", "4", "5", "Bar"];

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
	const [table, setTable] = useState("");
	const [toppings, setToppings] = useState<PizzaToppings>();
	const [size, setSize] = useState<PizzaSize>("L");
	const [crust, setCrust] = useState<PizzaCrust>();

	const [active, setActive] = useState(0);

	const nextStep = () =>
		setActive((current) => (current < 4 ? current + 1 : current));

	// const prevStep = () =>
	// 	setActive((current) => (current > 0 ? current - 1 : current));

	const handleTableSelection = (
		event: React.ChangeEvent<HTMLSelectElement>,
	) => {
		setTable(event.currentTarget.value);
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

	return (
		<Container size="lg">
			<Title order={1}>New Order</Title>

			<Stepper active={active} onStepClick={setActive}>
				<Stepper.Step
					label="Select your table"
					description={table && `Table ${table}`}
				>
					<NativeSelect
						label="Select your table"
						name="table"
						data={TABLES}
						defaultValue={"1"}
						onChange={handleTableSelection}
					/>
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
							value={crust}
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
				</Stepper.Step>
				<Stepper.Step label="Choose your size" description={size}>
					<div>
						<Text size="md">
							<label htmlFor="pizza-size">Size</label>
						</Text>
						<SegmentedControl<PizzaSize>
							value={size}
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

					<Group>
						<Button>Order Now</Button>
						<Button variant="secondary">Cancel</Button>
					</Group>
				</Stepper.Completed>
			</Stepper>
		</Container>
	);
}

export default NewOrderPage;
