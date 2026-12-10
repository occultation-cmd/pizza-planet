
// An Error that also carries the HTTP status, so callers can react to 401
// (not logged in), 404 (no such order) or 409 (duplicate order).
export class ApiError extends Error {
	status: number;

	constructor(message: string, status: number) {
		super(message);
		this.name = "ApiError";
		this.status = status;
	}
}

export const request = async <T>(url: string, init?: RequestInit): Promise<T> => {
	const response = await fetch(url, init);

	// An error from the proxy (backend down, say) is HTML, not JSON.
	const body = await response.json().catch(() => null);

	if (!response.ok || body === null) {
		// The API puts its message in `msg` for token errors, otherwise `detail`.
		const message =
			body?.msg ?? body?.detail ?? `Request failed (${response.status})`;
		throw new ApiError(message, response.status);
	}

	return body;
};