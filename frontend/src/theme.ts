// The retro slice shop theme. The decisions behind it are in docs/design.md.
import {
	Card,
	type CSSVariablesResolver,
	createTheme,
	type MantineColorsTuple,
	Modal,
	Title,
} from "@mantine/core";

const INK = "#2b1d16";
const CREAM = "#fbf3e4";

// Mantine needs ten shades per color. Shade 7 is the one named in the design.
const tomato: MantineColorsTuple = [
	"#fdecea",
	"#f8d3d0",
	"#efa7a1",
	"#e6776f",
	"#df5046",
	"#da382c",
	"#cf2f23",
	"#b7281e",
	"#a01f17",
	"#8a150e",
];
const basil: MantineColorsTuple = [
	"#e9f6ef",
	"#d5e9de",
	"#aad3bd",
	"#7bbb99",
	"#55a77b",
	"#3d9b69",
	"#2d8a58",
	"#1f6b45",
	"#185a39",
	"#0b4a2d",
];
const mustard: MantineColorsTuple = [
	"#fff7e1",
	"#feedcb",
	"#fbd99a",
	"#f8c464",
	"#f5b237",
	"#f2b134",
	"#e49a0d",
	"#c68500",
	"#b07500",
	"#996400",
];

export const theme = createTheme({
	colors: { tomato, basil, mustard },
	primaryColor: "basil",
	primaryShade: 7,
	black: INK,
	fontFamily: '"DM Sans Variable", system-ui, sans-serif',
	headings: {
		fontFamily: '"Alfa Slab One", Georgia, serif',
		// Alfa Slab One has one weight. Asking for bold would fake it.
		fontWeight: "400",
	},
	defaultRadius: "md",
	// Solid offset shadows, with no blur.
	shadows: {
		xs: `2px 2px 0 ${INK}`,
		sm: `3px 3px 0 ${INK}`,
		md: `4px 4px 0 ${INK}`,
		lg: `6px 6px 0 ${INK}`,
		xl: `8px 8px 0 ${INK}`,
	},
	components: {
		Title: Title.extend({ defaultProps: { c: "tomato.7" } }),
		Card: Card.extend({
			defaultProps: { withBorder: true, shadow: "md", radius: "lg" },
			styles: { root: { borderWidth: 3, borderColor: INK } },
		}),
		Modal: Modal.extend({
			defaultProps: { radius: "lg", shadow: "xl" },
			styles: { content: { border: `3px solid ${INK}` } },
		}),
	},
});

// Page colors, which createTheme has no setting for.
export const cssVariablesResolver: CSSVariablesResolver = () => ({
	variables: {},
	light: {
		"--mantine-color-body": CREAM,
		// Mantine's default gray is hard to read on cream.
		"--mantine-color-dimmed": "#6b5546",
	},
	dark: {},
});
