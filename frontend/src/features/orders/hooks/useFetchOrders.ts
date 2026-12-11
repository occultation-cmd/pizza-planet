import { useEffect, useState } from "react";
import { toErrorMessage } from "../../../utils/errorMessage";
import { getOrders, type Order } from "../api/orders";

const useFetchOrders = () => {
	const [orders, setOrders] = useState<Order[]>([]);
	const [loading, setLoading] = useState<boolean>(true);
	const [errorMessage, setErrorMessage] = useState<string>("");
	// Changing this runs the effect again.
	const [requestCount, setRequestCount] = useState<number>(0);

	useEffect(() => {
		// Set by the cleanup, so a response that arrives after the component has
		// gone, or after a newer request has started, is dropped.
		let ignore = false;

		const load = async () => {
			setLoading(true);
			setErrorMessage("");

			try {
				const data = await getOrders();
				if (!ignore) setOrders(data);
			} catch (error: unknown) {
				if (!ignore) {
					setErrorMessage(toErrorMessage(error));
				}
			} finally {
				if (!ignore) setLoading(false);
			}
		};

		load();

		return () => {
			ignore = true;
		};
	}, [requestCount]);

	// Call after changing orders, such as deleting one.
	const refetch = () => setRequestCount((count) => count + 1);

	return { orders, loading, errorMessage, refetch };
};

export default useFetchOrders;
