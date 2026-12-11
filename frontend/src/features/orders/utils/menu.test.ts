import { describe, expect, it } from "vitest";
import { crustName, findPizza, pizzaName, sizeName } from "./menu";

describe("menu names", () => {
	it("turns codes into the words to show", () => {
		expect(pizzaName("PROS-ARUGULA")).toBe("Prosciutto Arugula");
		expect(crustName("GRANDMA")).toBe("Grandma");
		expect(sizeName("XL")).toBe("Extra Large");
	});

	it("shows a code that isn't on the menu as it is", () => {
		expect(pizzaName("ANCHOVY")).toBe("ANCHOVY");
		expect(crustName("DEEP")).toBe("DEEP");
		expect(sizeName("XXL")).toBe("XXL");
		expect(findPizza("ANCHOVY")).toBeUndefined();
	});

	it("gives nothing when nothing is picked", () => {
		expect(pizzaName(undefined)).toBeUndefined();
		expect(crustName(undefined)).toBeUndefined();
		expect(sizeName(undefined)).toBeUndefined();
	});
});
