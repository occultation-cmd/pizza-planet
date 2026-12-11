import Fuse from "fuse.js";
import type { Order } from "./api/orders";
import { CRUSTS, PIZZAS, SIZES } from "./data";

// Search the words shown on the cards, not the API's codes.
const toSearchable = (order: Order) => ({
	order,
	pizza:
		PIZZAS.find((pizza) => pizza.value === order.Flavor)?.name ?? order.Flavor,
	crust:
		CRUSTS.find((crust) => crust.value === order.Crust)?.label ?? order.Crust,
	size: SIZES.find((size) => size.value === order.Size)?.label ?? order.Size,
});

/**
 * Orders that match every word of the query, in the order given.
 * Words are matched fuzzily. Numbers are exact: "3" is table 3 or order 3,
 * "table 3" is only the table, and "#3" or "order 3" is only the order.
 */
export const searchOrders = (orders: Order[], query: string): Order[] => {
	const words = query
		.toLowerCase()
		// Join "table 3" and "order 3" into one word each.
		.replace(/\btable\s*(\d+)/g, "t:$1")
		.replace(/\border\s*#?\s*(\d+)/g, "#$1")
		.split(/\s+/)
		.filter(Boolean);

	const fuse = new Fuse(orders.map(toSearchable), {
		keys: ["pizza", "crust", "size"],
		// 0 is an exact match and 1 matches anything.
		threshold: 0.3,
		// Match anywhere in the text, not just near the start.
		ignoreLocation: true,
	});

	return words.reduce((matches, word) => {
		const number = word.match(/^(t:|#)?(\d+)$/);

		if (number) {
			const [, prefix, digits] = number;
			const value = Number(digits);
			return matches.filter(
				(order) =>
					(prefix !== "#" && order.Table_No === value) ||
					(prefix !== "t:" && order.Order_ID === value),
			);
		}

		const found = new Set(fuse.search(word).map(({ item }) => item.order));
		return matches.filter((order) => found.has(order));
	}, orders);
};
