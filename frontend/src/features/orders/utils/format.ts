// The API's timestamps are UTC but lack the "Z" that says so.
export const formatTimestamp = (timestamp: string) =>
	new Date(`${timestamp}Z`).toLocaleString();
