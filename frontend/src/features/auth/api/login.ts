import { saveToken } from "./token.ts";

export interface Credentials {
	username: string;
	password: string;
}

// Logs in and stores the token. Throws an Error with a message fit to show the
// user if the login fails.
export const login = async (credentials: Credentials): Promise<void> => {
	const response = await fetch("/api/auth", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(credentials),
	});

	// An error from the proxy (backend down, say) is HTML, not JSON.
	const body = await response.json().catch(() => null);

	if (!response.ok || !body?.access_token) {
		throw new Error(body?.msg ?? `Login failed (${response.status})`);
	}

	console.log('saved token', body.access_token)

	saveToken(body.access_token);
};
