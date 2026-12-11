import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { formatTimestamp } from "./format";

describe("formatTimestamp", () => {
	// In UTC, local time and UTC would be the same and the test couldn't fail.
	beforeAll(() => {
		vi.stubEnv("TZ", "America/Chicago");
	});

	afterAll(() => {
		vi.unstubAllEnvs();
	});

	it("reads the API's timestamp as UTC, not local time", () => {
		const sameMoment = new Date(Date.UTC(2026, 0, 15, 18, 30, 5));

		expect(formatTimestamp("2026-01-15T18:30:05")).toBe(
			sameMoment.toLocaleString(),
		);
	});
});
