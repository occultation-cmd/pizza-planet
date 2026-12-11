import type { DisplayCrust, DisplaySize, PizzaStyle } from "./types";

export const TABLES = ["1", "2", "3", "4", "5"];

export const PIZZAS: PizzaStyle[] = [
	{
		name: "Cheese",
		image: "/images/cheese",
		value: "CHEESE",
		description: "Good ol’ cheese pizza, nothing beats that",
	},
	{
		name: "Beef - Normal",
		image: "/images/beef-normal",
		value: "BEEF-NORMAL",
		description: "Having beef with non-bovine pizza is normal",
	},
	{
		name: "Chicken Fajita",
		image: "/images/chicken-fajita",
		value: "CHICKEN-FAJITA",
		description:
			"Smoking hot fajita meat, monterey jack, dabs of refried beans: only thing missing is the fajita skillet",
	},
	{
		name: "Pepperoni",
		image: "/images/pepperoni",
		value: "PEPPERONI",
		description: "Spicy natural casing pepperoni on mozz and a spicy marinara",
	},
	{
		name: "Prosciutto Arugula",
		image: "/images/proscuitto-arugula",
		value: "PROS-ARUGULA",
		description: "Paper-thin prosciutto, peppery arugula and a shower of parmesan",
	},
	{
		name: "Vegan Pepperoni",
		image: "/images/vegan-pepperoni",
		value: "VEGAN-PEPPERONI",
		description: "All the spicy, crispy-edged goodness, none of the pig",
	},
	{
		name: "Supreme",
		image: "/images/supreme",
		value: "SUPREME",
		description: "Pepperoni, sausage, mushrooms, green peppers, red onion and olives: why choose?",
	},
	{
		name: "Hawaiian",
		image: "/images/hawaiian",
		value: "HAWAIIAN",
		description: "Ham and sweet pineapple. Non-controversial actually.  Quite tasty",
	},
	{
		name: "Calabresa",
		image: "/images/calabresa",
		value: "CALABRESA",
		description: "A Brazilian favorite: sliced calabresa sausage, onion rings and black olives",
	},
	{
		name: "Portuguesa",
		image: "/images/portuguesa",
		value: "PORTUGUESA",
		description: "Ham, calabresa, egg, onion, peas, corn and olives, the Brazilian way",
	},
	{
		name: "Meatball",
		image: "/images/meatball",
		value: "MEATBALL",
		description: "Sliced meatballs and fresh parsley, like Sunday supper on a crust",
	},
	{
		name: "Greek Salad",
		image: "/images/greek-salad",
		value: "GREEK-SALAD",
		description: "Feta, cucumber, tomatoes, red onion and Kalamata olives. Practically a salad",
	},
];

export const CRUSTS: DisplayCrust[] = [
	{ label: "Normal", value: "NORMAL" },
	{ label: "Thin", value: "THIN" },
	{ label: "Stuffed", value: "STUFFED" },
	{ label: "Grandma", value: "GRANDMA" },
];

export const SIZES: DisplaySize[] = [
	{ label: "Small", value: "S" },
	{ label: "Medium", value: "M" },
	{ label: "Large", value: "L" },
	{ label: "Extra Large", value: "XL" },
];
