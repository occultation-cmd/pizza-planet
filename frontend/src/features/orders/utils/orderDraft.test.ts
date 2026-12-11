import { describe, expect, it } from "vitest";
import {
	missingSelections,
	nextStepIndex,
	type OrderDraft,
	toNewOrder,
} from "./orderDraft";

const complete: OrderDraft = {
	table: 3,
	toppings: "CHEESE",
	crust: "THIN",
	size: "L",
};

describe("missingSelections", () => {
	it("lists everything for an empty order, in step order", () => {
		expect(missingSelections({})).toEqual(["table", "pizza", "crust", "size"]);
	});

	it("lists only what is missing", () => {
		expect(
			missingSelections({ ...complete, toppings: undefined, size: undefined }),
		).toEqual(["pizza", "size"]);
	});

	it("is empty for a complete order", () => {
		expect(missingSelections(complete)).toEqual([]);
	});
});

describe("toNewOrder", () => {
	it("builds the API's shape", () => {
		expect(toNewOrder(complete)).toEqual({
			Table_No: 3,
			Flavor: "CHEESE",
			Crust: "THIN",
			Size: "L",
		});
	});

	it.each(["table", "toppings", "crust", "size"] as const)(
		"returns null without %s",
		(field) => {
			expect(toNewOrder({ ...complete, [field]: undefined })).toBeNull();
		},
	);
});

describe("nextStepIndex", () => {
	it("moves forward one step", () => {
		expect(nextStepIndex(0, 4)).toBe(1);
	});

	it("stops at the last step", () => {
		expect(nextStepIndex(4, 4)).toBe(4);
	});
});
