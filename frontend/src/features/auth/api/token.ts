// Stores the JWT in a cookie. The cookie can't be HttpOnly, because the API only
// accepts the token in an Authorization header, so our code has to read it.
const COOKIE_NAME = "access_token";

// The expiry time inside the JWT, in seconds since 1970.
const getExpiry = (token: string): number => {
	const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
	return JSON.parse(atob(payload)).exp;
};

const writeCookie = (value: string, expires: Date) => {
	const secure = window.location.protocol === "https:" ? "; Secure" : "";
	document.cookie = `${COOKIE_NAME}=${value}; Path=/; Expires=${expires.toUTCString()}; SameSite=Strict${secure}`;
};

// The cookie expires with the token, so an expired token is never returned.
export const saveToken = (token: string) => {
	writeCookie(token, new Date(getExpiry(token) * 1000));
};

export const getToken = (): string | null => {
	const prefix = `${COOKIE_NAME}=`;
	const cookie = document.cookie
		.split("; ")
		.find((entry) => entry.startsWith(prefix));
	return cookie ? cookie.slice(prefix.length) : null;
};

export const clearToken = () => {
	writeCookie("", new Date(0));
};

// Spread into the headers of any request that needs a logged-in user.
export const authHeaders = (): Record<string, string> => {
	const token = getToken();
	return token ? { Authorization: `Bearer ${token}` } : {};
};

export const isLoggedIn = (): boolean => !!getToken();
