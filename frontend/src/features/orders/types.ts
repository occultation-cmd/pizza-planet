export type PizzaSize = "S" | "M" | "L" | "XL";

export type PizzaStyle = {
	name: string;
	/** Path without size or extension, see PizzaPicture */
	image: string;
	value: PizzaToppings;
	description?: string;
};

export type PizzaToppings =
	| "BEEF-NORMAL"
	| "CHEESE"
	| "CHICKEN-FAJITA"
	| "PEPPERONI"
	| "PROS-ARUGULA"
	| "VEGAN-PEPPERONI"
	| "SUPREME"
	| "HAWAIIAN"
	| "CALABRESA"
	| "PORTUGUESA"
	| "MEATBALL"
	| "GREEK-SALAD";

export type PizzaCrust = "NORMAL" | "THIN" | "STUFFED" | "GRANDMA";

export type DisplaySize = {
	label: string;
	value: PizzaSize;
};

export type DisplayCrust = {
	label: string;
	value: PizzaCrust;
};

/** One step of building an order, shown by the stepper or the accordion */
export type OrderStep = {
	label: string;
	/** What was picked, once something has been */
	description?: string;
	content: React.ReactNode;
};
