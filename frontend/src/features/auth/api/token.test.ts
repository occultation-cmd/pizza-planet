import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
	authHeaders,
	getExpiry,
	isLoggedIn,
	readCookie,
	saveToken,
} from "./token";

// A JWT is three base64url parts. Only the middle one matters here.
const makeToken = (payload: object) => {
	const encoded = btoa(JSON.stringify(payload))
		.replace(/\+/g, "-")
		.replace(/\//g, "_")
		.replace(/=/g, "");
	return `header.${encoded}.sig`;
};

describe("getExpiry", () => {
	it("reads the expiry time from the token", () => {
		expect(getExpiry(makeToken({ exp: 1800000000 }))).toBe(1800000000);
	});

	it("handles the characters that base64url swaps", () => {
		// "~~~???" encodes to characters that differ from plain base64.
		const token = makeToken({ sub: "~~~???", exp: 5 });

		expect(token.split(".")[1]).toMatch(/[-_]/);
		expect(getExpiry(token)).toBe(5);
	});
});

describe("readCookie", () => {
	it("finds one cookie among several", () => {
		expect(readCookie("a=1; access_token=abc; b=2", "access_token")).toBe("abc");
	});

	it("returns null when the cookie isn't there", () => {
		expect(readCookie("", "access_token")).toBeNull();
		expect(readCookie("old_access_token=abc", "access_token")).toBeNull();
	});
});

describe("the stored token", () => {
	// Stands in for the browser. It just remembers what was last written.
	const document = { cookie: "" };

	beforeEach(() => {
		document.cookie = "";
		vi.stubGlobal("document", document);
		vi.stubGlobal("window", { location: { protocol: "http:" } });
	});

	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("is saved in a cookie that expires with it", () => {
		saveToken(makeToken({ exp: 0 }));

		expect(document.cookie).toContain("Expires=Thu, 01 Jan 1970 00:00:00 GMT");
		expect(document.cookie).toContain("SameSite=Strict");
	});

	it("is sent as a bearer token", () => {
		document.cookie = "access_token=abc";

		expect(isLoggedIn()).toBe(true);
		expect(authHeaders()).toEqual({ Authorization: "Bearer abc" });
	});

	it("adds no header when logged out", () => {
		expect(isLoggedIn()).toBe(false);
		expect(authHeaders()).toEqual({});
	});
});
