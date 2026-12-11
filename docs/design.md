# Design: retro slice shop

A friendly neighborhood pizzeria for a customer ordering at their table,
**designed for phones first**. One light color scheme, whatever the device
setting.

## Foundation (done, in `frontend/src/theme.ts`)

| Role | Color | In Mantine |
|---|---|---|
| Main buttons, links | Basil `#1f6b45` | `basil`, the primary color |
| Logo, headlines | Tomato `#b7281e` | `tomato.7` (`Title` uses it by default) |
| Highlights, behind dark text only | Mustard `#f2b134` | `mustard.5` |
| Page background | Cream `#fbf3e4` | body color |
| Text | Dark brown `#2b1d16` | `black` |

- Red stays reserved for errors, so main buttons are green.
- Headlines use Alfa Slab One. Everything else uses DM Sans.
- Decoration is limited to thick borders, rounded corners, solid offset shadows
  and one checkerboard strip. `Card` and `Modal` already have the first three.

## Voice

Retro personality in headlines, colors and imagery. Form labels, key buttons
("Place order") and error messages stay plain.

## To do

- [x] **Header:** "Pizza Planet" wordmark (slab font, tomato) and log in/out.
      Checkerboard "tablecloth" strip underneath.
- [ ] **Navigation:** on phones, a bar fixed to the bottom with Home, Order and
      My orders. On tablet and wider, the links stay in the top bar.
- [ ] **Home:** one muted, looping video filling the screen under a darkening
      layer. Headline "Hot slices, made fresh" and a "Start your order" button,
      which opens the login dialog if needed and then goes to the new order page.
      Show a still image to people who prefer reduced motion.
- [ ] **New order:** pizzas as large photo cards, two across on phones. Crust,
      size and table as big tappable tiles. The selected choice is outlined and
      checked. The four steps and Next buttons stay.
- [x] **Order list:** each order is a card styled like a diner ticket, in a grid
      of one, two or three across.
- [x] **Confirmation:** after ordering, the list shows an "Order up!" banner and
      highlights the new order. This is assignment item 4.
- [ ] **Favicon:** a simple pizza slice.

## Snippet: checkerboard strip

```tsx
<Box
	h={16}
	style={{
		background:
			"repeating-conic-gradient(var(--mantine-color-tomato-7) 0 25%, #fff 0 50%) 0 0 / 16px 16px",
	}}
/>
```
