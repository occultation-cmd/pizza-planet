/** Text to show the user for something caught by a try/catch */
export const toErrorMessage = (error: unknown): string =>
	error instanceof Error ? error.message : "Unknown error";
