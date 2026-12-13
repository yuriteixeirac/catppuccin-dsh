# Catppuccin theme for DeepSeek Harness Web

A palette bundle for the DSH Web client. It paints **Catppuccin Latte** in light
mode and **Catppuccin Mocha** in dark mode, and follows the Light / Dark /
System choice that already lives in **Settings → General → Appearance**.

![Catppuccin Latte and Catppuccin Mocha palettes side by side](docs/preview.svg)

## How it works

The Host theme service offers two extension points. A theme registered with
`ctx.theme.register()` is an in-process id: it is neither listed in the
Appearance row nor persisted, because the durable preference schema only accepts
`light`, `dark`, and `system`. This bundle therefore uses the other one,
`ctx.theme.overrideTokens(source, tokens)`, which stacks a palette layer on top
of whichever theme is active.

Consequences:

- The user keeps the product's own Light / Dark / System control; nothing else
  in Settings changes.
- Every token value is a `{ light, dark }` pair, so switching color scheme
  repaints from the matching Catppuccin flavor.
- Removing or disabling the bundle removes the layer and restores the stock
  palette.

## Coverage

`client.js` overrides the complete alias layer of the installed token sheets:

- every `--dsw-alias-*` and `--dsw-specific-*` token from `design-platform.css`
  (surfaces, borders, labels, brand, buttons, cards, hover cards, illustrations,
  interactive washes, JSON tree, markdown/code blocks, scrollbars, semantic
  states, diff colors, overlays, sidebar);
- the onboarding palette and its named gradients;
- the `--shiki-token-*` syntax colors, so highlighted code follows Catppuccin
  too.

The static design ramp (`--dsw-static-*`) is deliberately left alone: components
read those values directly for artwork and decorative gradients, so overriding
them would repaint illustrations and could invert ink-on-color pairs.

## Where to find it, and how to turn it off

The plugin adds **no Catppuccin entry to the Appearance list**. That row stays
Light / Dark / System on purpose, and those three choices decide between Latte
and Mocha (System follows the OS). The only switch is the plugin's own row in
**Settings → Plugins**: turn it off or remove it to restore the stock palette.
While it is on, the evidence that it works is the repaint itself.

## Limitations

- The palette is applied by the Client plugin, so the pre-plugin boot palette
  (the HTML shell painted before the module runs) is still the stock light or
  dark page. Expect no more than that first-paint moment.
- Plugin icons and other fixed inline SVG artwork keep their own colors; only
  the tokenized surfaces follow the theme.
- Catppuccin flavors are fixed: Latte for light, Mocha for dark. Frappé and
  Macchiato are not exposed.
- Light-mode syntax colors use the canonical Catppuccin Latte roles, so
  comments and strings sit slightly below the stock syntax palette's contrast.
  The JSON tree uses a darkened Latte green because its type is smaller.

## Install

Install the directory as a bundle from **Settings → Plugins → Add plugin** (or
let the agent run `plugin_manager` `install_bundle` on this directory), then
reload the Web page.
