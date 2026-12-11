import { describe, expect, it } from "vitest";
import { hasCredentials } from "./validation";

describe("hasCredentials", () => {
	it("needs both a username and a password", () => {
		expect(hasCredentials("test", "test")).toBe(true);
		expect(hasCredentials("", "test")).toBe(false);
		expect(hasCredentials("test", "")).toBe(false);
	});
});
