import { Box, Button, Overlay, Paper, Stack, Text, Title } from "@mantine/core";
import { useReducedMotion } from "@mantine/hooks";

const VideoHero = () => {
	// Read on the first render, so the video never starts for these users.
	const reducedMotion = useReducedMotion(false, {
		getInitialValueInEffect: false,
	});

	return (
		<Paper
			pos="relative"
			radius="lg"
			h={475}
			px="md"
			ta="center"
			style={{
				border: "3px solid var(--mantine-color-tomato-7)",
				overflow: "hidden",
				display: "grid",
				placeItems: "center",
			}}
		>
			<Box
				component="video"
				src="/video/cutting-pizza.mp4"
				poster="/video/cutting-pizza-poster.jpg"
				autoPlay={!reducedMotion}
				preload={reducedMotion ? "none" : "auto"}
				muted
				loop
				playsInline
				aria-hidden
				pos="absolute"
				top={0}
				left={0}
				w="100%"
				h="100%"
				style={{ objectFit: "cover" }}
			/>
			{/* Darkens the video so the text stays readable */}
			<Overlay color="#2b1d16" backgroundOpacity={0.55} zIndex={1} />

			<Stack align="center" gap="xl" pos="relative" style={{ zIndex: 2 }}>
				<Title c="#fbf3e4" fz={{ base: 44, sm: 68 }} lh={1.15} maw={640} style={{ textWrap: "balance" }}>
					Hot slices, made fresh
				</Title>
				<Text c="#fbf3e4" fz={{ base: "lg", sm: "xl" }} maw={460} style={{ textWrap: "balance" }}>
					Pick your pizza, crust and size, and we'll bring it to your table.
				</Text>
				<Button radius="xl" size="xl" component="a" href="/orders/new">
					Start your order
				</Button>
			</Stack>
		</Paper>
	);
};

function HomePage() {
	return <VideoHero />;
}

export default HomePage;
