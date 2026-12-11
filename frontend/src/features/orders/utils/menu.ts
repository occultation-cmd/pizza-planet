import { CRUSTS, PIZZAS, SIZES } from "../data";

// The API stores codes such as "XL". These give the words to show for them.
// A code that isn't on the menu (an older order, say) is shown as it is, and
// undefined (nothing picked yet) stays undefined.

export const findPizza = (code: string | undefined) =>
	PIZZAS.find((pizza) => pizza.value === code);

export const pizzaName = <T extends string | undefined>(code: T) =>
	findPizza(code)?.name ?? code;

export const crustName = <T extends string | undefined>(code: T) =>
	CRUSTS.find((crust) => crust.value === code)?.label ?? code;

export const sizeName = <T extends string | undefined>(code: T) =>
	SIZES.find((size) => size.value === code)?.label ?? code;
