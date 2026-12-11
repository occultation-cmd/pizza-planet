import type { Order } from "../api/orders";

/** A sorted copy. Order numbers go up as orders are placed. */
export const newestFirst = (orders: Order[]): Order[] =>
	orders.toSorted((a, b) => b.Order_ID - a.Order_ID);
