import { describe, expect, it } from "vitest";
import { searchOrders } from "./search";
import { makeOrder } from "./testOrders";

const order = (
	Order_ID: number,
	Table_No: number,
	Flavor: string,
	Crust: string,
	Size: string,
) => makeOrder({ Order_ID, Table_No, Flavor, Crust, Size });

const orders = [
	order(11, 2, "BEEF-NORMAL", "STUFFED", "L"),
	order(8, 3, "PROS-ARUGULA", "STUFFED", "L"),
	order(7, 4, "VEGAN-PEPPERONI", "NORMAL", "XL"),
	order(4, 2, "CHICKEN-FAJITA", "STUFFED", "L"),
	order(3, 3, "CHICKEN-FAJITA", "NORMAL", "L"),
	order(2, 5, "CHEESE", "THIN", "S"),
	order(1, 1, "ANCHOVY", "NORMAL", "M"),
];

const search = (query: string) =>
	searchOrders(orders, query).map((o) => o.Order_ID);

describe("searchOrders", () => {
	it("returns everything, in the same order, for a blank query", () => {
		expect(search("")).toEqual([11, 8, 7, 4, 3, 2, 1]);
		expect(search("   ")).toEqual([11, 8, 7, 4, 3, 2, 1]);
	});

	it.each([
		["chicken", [4, 3]],
		["CHICKEN", [4, 3]],
		["chiken", [4, 3]],
		["fajta", [4, 3]],
		["arugula", [8]],
		["extra large", [7]],
		["small", [2]],
		["thin", [2]],
		["anchovy", [1]],
		["zzz", []],
	])("matches the words %j", (query, ids) => {
		expect(search(query)).toEqual(ids);
	});

	it("needs every word to match", () => {
		expect(search("large stuffed chicken")).toEqual([4]);
	});

	it.each([
		["3", [8, 3]],
		["table 3", [8, 3]],
		["Table3", [8, 3]],
		["#3", [3]],
		["order 3", [3]],
		["order #3", [3]],
		// Not order 11
		["1", [1]],
	])("matches the number in %j exactly", (query, ids) => {
		expect(search(query)).toEqual(ids);
	});

	it("combines numbers and words", () => {
		expect(search("table 2 chicken")).toEqual([4]);
	});
});
