import { request } from "../../../utils/fetchRequest";
import { authHeaders } from "../../auth/api/token";

export interface NewOrder {
	Table_No: number;
	Flavor: string;
	Crust: string;
	Size: string;
}

export interface Order extends NewOrder {
	Order_ID: number;
	// UTC, but without a trailing "Z".
	Timestamp: string;
}

export const getOrders = (): Promise<Order[]> =>
	request<Order[]>("/api/orders");

export const createOrder = (order: NewOrder): Promise<Order> =>
	request<Order>("/api/orders", {
		method: "POST",
		headers: { "Content-Type": "application/json", ...authHeaders() },
		body: JSON.stringify(order),
	});

export const deleteOrder = async (orderId: number): Promise<void> => {
	await request(`/api/orders/${orderId}`, { method: "DELETE" });
};
