import { Image, type ImageProps } from "@mantine/core";

// Must match the widths made by scripts/resize-images.sh.
const WIDTHS = [320, 640, 960];

interface PizzaPictureProps extends ImageProps {
	/** Path without size or extension, e.g. "/images/cheese" */
	src: string;
	/** How wide the image is shown, so the browser can pick a file */
	sizes: string;
}

export default function PizzaPicture({
	src,
	sizes,
	...imageProps
}: PizzaPictureProps) {
	const srcSet = (extension: string) =>
		WIDTHS.map((width) => `${src}-${width}.${extension} ${width}w`).join(", ");

	return (
		<picture>
			<source type="image/webp" srcSet={srcSet("webp")} sizes={sizes} />
			{/* The pizza's name is always shown next to it, so alt is empty. */}
			<Image
				{...imageProps}
				src={`${src}-640.jpg`}
				srcSet={srcSet("jpg")}
				sizes={sizes}
				alt=""
				loading="lazy"
			/>
		</picture>
	);
}
