import { describe, expect, it } from "vitest";
import { toErrorMessage } from "./errorMessage";

describe("toErrorMessage", () => {
	it("uses an Error's message", () => {
		expect(toErrorMessage(new Error("Table is full"))).toBe("Table is full");
	});

	it("doesn't show anything else that was thrown", () => {
		expect(toErrorMessage("oops")).toBe("Unknown error");
		expect(toErrorMessage(undefined)).toBe("Unknown error");
	});
});
