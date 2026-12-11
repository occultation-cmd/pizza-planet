import "@fontsource-variable/dm-sans";
import "@fontsource/alfa-slab-one";
import { MantineProvider } from "@mantine/core";
import "@mantine/core/styles.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Toaster } from "react-hot-toast";
import { BrowserRouter } from "react-router";
import App from "./App.tsx";
import { cssVariablesResolver, theme } from "./theme.ts";

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<MantineProvider
			theme={theme}
			cssVariablesResolver={cssVariablesResolver}
			forceColorScheme="light"
		>
			<BrowserRouter>
				<App />
				<Toaster />
			</BrowserRouter>
		</MantineProvider>
	</StrictMode>,
);
