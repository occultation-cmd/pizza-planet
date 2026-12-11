import type { NewOrder } from "../api/orders";
import type { PizzaCrust, PizzaSize, PizzaToppings } from "../types";

/** An order while it is being put together */
export type OrderDraft = {
	table?: number;
	toppings?: PizzaToppings;
	crust?: PizzaCrust;
	size?: PizzaSize;
};

/** What still has to be picked, in the order of the steps */
export const missingSelections = ({
	table,
	toppings,
	crust,
	size,
}: OrderDraft): string[] =>
	[
		!table && "table",
		!toppings && "pizza",
		!crust && "crust",
		!size && "size",
	].filter((name) => name !== false);

/** The order in the API's shape, or null if something is still missing */
export const toNewOrder = ({
	table,
	toppings,
	crust,
	size,
}: OrderDraft): NewOrder | null => {
	if (!table || !toppings || !crust || !size) return null;

	return { Table_No: table, Flavor: toppings, Crust: crust, Size: size };
};

/** The step after this one, stopping at the last */
export const nextStepIndex = (current: number, last: number): number =>
	Math.min(current + 1, last);
