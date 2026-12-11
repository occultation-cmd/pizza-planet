#!/bin/sh
# Makes the web sizes of each pizza photo. Needs ImageMagick.
# Run again after adding or replacing a photo in images-original/.
# The widths must match WIDTHS in src/features/orders/components/PizzaPicture.tsx.
set -eu
cd "$(dirname "$0")/.."
mkdir -p public/images

for source in images-original/*.jpeg; do
	name=$(basename "$source" .jpeg)
	for width in 320 640 960; do
		convert "$source" -resize "${width}x" -strip -quality 78 "public/images/$name-$width.webp"
		convert "$source" -resize "${width}x" -strip -quality 78 -interlace Plane "public/images/$name-$width.jpg"
	done
done
