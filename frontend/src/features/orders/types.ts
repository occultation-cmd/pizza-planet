export type PizzaSize = "S" | "M" | "L" | "XL";

export type PizzaStyle = {
	name: string;
	image: string;
	value: PizzaToppings;
};

export type PizzaToppings = "BEEF-NORMAL" | "CHEESE" | "CHICKEN-FAJITA" | "PEPPERONI"

export type PizzaCrust = "NORMAL" | "THIN" | "STUFFED" | "GRANDMA";