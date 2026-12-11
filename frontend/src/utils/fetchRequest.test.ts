import { afterEach, describe, expect, it, vi } from "vitest";
import { ApiError, request } from "./fetchRequest";

const respondWith = (body: string, status = 200) =>
	vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(body, { status })));

afterEach(() => {
	vi.unstubAllGlobals();
});

describe("request", () => {
	it("returns the JSON body", async () => {
		respondWith('{"Order_ID": 7}');

		await expect(request("/api/orders")).resolves.toEqual({ Order_ID: 7 });
	});

	it.each([
		["msg", '{"msg": "Token has expired"}', "Token has expired"],
		["detail", '{"detail": "Order not found"}', "Order not found"],
		["neither", "{}", "Request failed (400)"],
	])("takes the error message from %s", async (_field, body, message) => {
		respondWith(body, 400);

		await expect(request("/api/orders")).rejects.toThrow(message);
	});

	it("keeps the HTTP status on the error", async () => {
		respondWith('{"msg": "Missing token"}', 401);

		const error = await request("/api/orders").catch((e: unknown) => e);

		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status: 401 });
	});

	it("fails on a response that isn't JSON, even with status 200", async () => {
		respondWith("<html>Bad gateway</html>");

		await expect(request("/api/orders")).rejects.toThrow(
			"Request failed (200)",
		);
	});
});
