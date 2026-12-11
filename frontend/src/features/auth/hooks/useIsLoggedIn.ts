import { useEffect, useSyncExternalStore } from "react";
import {
	getExpiry,
	getToken,
	isLoggedIn,
	notifyAuthChange,
	subscribeToAuth,
} from "../api/token";

// setTimeout can't wait longer than this (about 24 days).
const MAX_DELAY = 2 ** 31 - 1;

// True while the user has a valid token. It re-renders the component on login,
// on logout and when the token expires, wherever those happen.
export default function useIsLoggedIn(): boolean {
	const loggedIn = useSyncExternalStore(subscribeToAuth, isLoggedIn);

	useEffect(() => {
		const token = getToken();
		if (!loggedIn || !token) return;

		const delay = Math.min(getExpiry(token) * 1000 - Date.now() + 500, MAX_DELAY);
		const timer = setTimeout(notifyAuthChange, Math.max(delay, 0));
		return () => clearTimeout(timer);
	}, [loggedIn]);

	return loggedIn;
}
