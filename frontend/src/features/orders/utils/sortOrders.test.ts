import { describe, expect, it } from "vitest";
import { newestFirst } from "./sortOrders";
import { makeOrder } from "./testOrders";

describe("newestFirst", () => {
	const orders = [
		makeOrder({ Order_ID: 2 }),
		makeOrder({ Order_ID: 10 }),
		makeOrder({ Order_ID: 9 }),
	];

	it("sorts by order number, highest first", () => {
		expect(newestFirst(orders).map((o) => o.Order_ID)).toEqual([10, 9, 2]);
	});

	it("leaves the original list alone", () => {
		newestFirst(orders);

		expect(orders.map((o) => o.Order_ID)).toEqual([2, 10, 9]);
	});
});
