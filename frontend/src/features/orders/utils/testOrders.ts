// Test data only.
import type { Order } from "../api/orders";

export const makeOrder = (fields: Partial<Order> = {}): Order => ({
	Order_ID: 1,
	Table_No: 1,
	Flavor: "CHEESE",
	Crust: "NORMAL",
	Size: "M",
	Timestamp: "2026-01-15T18:30:00",
	...fields,
});
