---
name: Flathub
description: An app catalog for Linux, with workspaces for publishers and maintainers.
colors:
  primary: "oklch(63.85% 0.1314 251.94)"
  on-primary: "oklch(98.48% 0 0)"
  light:
    background: "#ffffff"
    foreground: "oklch(25.61% 0.0354 296.84)"
    card: "#ffffff"
    card-foreground: "{colors.light.foreground}"
    border: "oklch(89.56% 0.0045 91.45)"
    link: "oklch(49.79% 0.1314 251.94)"
  dark:
    background: "oklch(35.42% 0.0248 301.11)"
    foreground: "oklch(89.56% 0.0045 91.45)"
    card: "oklch(25.61% 0.0354 296.84)"
    card-foreground: "oklch(98.48% 0 0)"
    border: "oklch(48.56% 0.0136 312.8)"
    link: "{colors.primary}"
typography:
  body:
    fontFamily: Inter
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.75
  app-name:
    fontFamily: Inter
    fontSize: 1rem
    fontWeight: 600
  control:
    fontFamily: Inter
    fontSize: 0.875rem
    fontWeight: 500
rounded:
  control: 8px
  card: 12px
spacing:
  icon-label: 0.5rem
  card-inset: 1rem
  section-gap: 1.5rem
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.control}"
    rounded: "{rounded.control}"
    height: 2.25rem
  app-card:
    rounded: "{rounded.card}"
    padding: "{spacing.card-inset}"
  input:
    height: 3rem
    rounded: "{rounded.card}"
  select-trigger:
    height: 2.25rem
    rounded: 6px
  native-picker:
    height: 2.75rem
    rounded: "{rounded.control}"
  checkbox:
    size: 1rem
    rounded: 4px
  switch:
    width: 2.25rem
    height: 1.25rem
  alert-light:
    backgroundColor: "{colors.light.background}"
    textColor: "{colors.light.foreground}"
    rounded: "{rounded.control}"
  alert-dark:
    backgroundColor: "{colors.dark.background}"
    textColor: "{colors.dark.foreground}"
    rounded: "{rounded.control}"
  payment-form-light:
    backgroundColor: "{colors.light.card}"
    rounded: "{rounded.card}"
  payment-form-dark:
    backgroundColor: "{colors.dark.card}"
    rounded: "{rounded.card}"
  review-card-light:
    textColor: "{colors.light.card-foreground}"
  review-card-dark:
    textColor: "{colors.dark.card-foreground}"
  separator-light:
    backgroundColor: "{colors.light.border}"
  separator-dark:
    backgroundColor: "{colors.dark.border}"
  tooltip:
    rounded: "{rounded.card}"
    padding: 0.75rem
  link-light:
    textColor: "{colors.light.link}"
  link-dark:
    textColor: "{colors.dark.link}"
---

# Flathub website

## Overview

People browse the catalog by icon and compare apps by name and summary.
Use the publisher's colors and screenshot in a featured banner. Use one
background color for all search results.

Maintainers scan build and moderation pages for failed jobs and proposed
changes. Use the same controls, type and color roles as the catalog. Set
metadata in compact rows so maintainers can compare status labels across jobs.

## Colors

Celestial blue identifies actions and links. Text links use the darker blue
on white and the primary blue on Arsenic, the violet gray page background
in dark mode. Dark Gunmetal is the default text color in light mode and the
`card` token in dark mode. Pair each background with its foreground token.
`@frontend/styles/main.css` defines these pairs and the destructive, muted,
status and chart colors.

Choose banner text that contrasts with the app's AppStream branding, as in
`@frontend/src/components/application/HeroBanner.tsx`. Pair build status
colors with a label or icon. Use the chart palette for data series so their
colors don't imply a build result.

## Typography

Use Inter for interface text. Set the app name in 16px semibold and the
summary in 14px regular. Reserve large, bold titles for pages and featured
apps. Use a 28px line height for paragraphs and tighter spacing for metadata.
Use tabular numerals for build values that readers compare. Let long app IDs
wrap on detail pages.

## Layout

Place the icon at the start of each result, with the name above the summary
beside it. The default card has 16px of padding and a 16px gap. At the
medium breakpoint, the icon grows from 64px to 96px and the summary limit
increases from two lines to three. Keep the icon at its set size when a
translated name needs more room.

The app details column uses 90% of the available width, then 1024px on wide
screens. The build workspace uses eleven twelfths of the available width,
up to 1400px. Its header stacks on narrow screens. Its metadata grid uses
two, three or six columns as space permits. Align content to the logical
start or end so the layout follows the reading direction. See
`@frontend/tailwind.config.ts` and `@frontend/styles/main.css`.

## Elevation

Use `shadow-md` around a white catalog card on a white page. For a flat app
row inside a group, change its background on hover. Separate build table
rows with dividers so readers can follow a column without crossing a shadow
at every row.

## Shapes

Use an 8px radius for buttons and a 12px radius for catalog cards. Round
only the outer corners of the split Install button so the two controls share
a straight edge. Keep the publisher's icon shape inside its square slot.

## Motion

Buttons change background color on hover and show a ring on keyboard focus.
The shared disclosure fades in over 100ms unless the reader requests reduced
motion. The disclosure card uses native `<details>`. The catalog loading
placeholder reserves space for the card's icon and text. Check that readers
can advance the featured carousel by hand. Check its autoplay with reduced
motion enabled.

## Voice & content strategy

Use the publisher's app name and summary. Label the main action on an app
page "Install". The verification mark identifies the publisher. Don't
describe it as a safety check. Translate labels on public controls.
Format dates and currency for the reader's locale. Let readers copy exact
build IDs, commands and failure details.

## Components

### Catalog and app details

- Subcategory links on category pages use `@frontend/src/components/Tile.tsx`.
  Center the subcategory name and increase the shadow on hover. App results use a
  start-aligned icon and summary instead.
- `@frontend/src/components/application/ApplicationCard.tsx` provides default,
  nested and flat cards with matching loading placeholders. Keep the
  verification mark next to the app name. Show the app ID when it helps
  readers distinguish builds or packages.
- Use `@frontend/src/components/application/AppOfTheDay.tsx` for a single
  featured pick. The hero banner uses `@frontend/@/components/ui/carousel.tsx`
  to page through several picks. The screenshot gallery in
  `@frontend/src/components/application/CarouselStrip.tsx` keeps each
  screenshot's proportions and provides dots for direct selection.
- `@frontend/src/components/application/InstallButton.tsx` gives apps a
  direct Install link with manual install and run commands in the adjacent
  menu. For an add-on, a single Install button opens its install instructions.
- `@frontend/src/components/application/sub-header/SubHeader.tsx` groups app
  facts such as permissions, platform support and download size. Keep each
  summary short and put the explanation in its detail dialog. Keep the
  publisher's verification mark separate from the permissions assessment.
- Use `@frontend/src/components/application/EolMessage.tsx` for an app that
  has reached end of life. A badge can mark the app in a list; on the detail
  page, leave room for the reason and any replacement.

### Navigation and search

- The site header and footer live in `@frontend/src/components/layout/Header.tsx`
  and `@frontend/src/components/layout/Footer.tsx`. Keep catalog search
  available through `@frontend/src/components/layout/SearchBar.tsx`.
  `@frontend/src/components/Breadcrumbs.tsx` shows the path to the current
  page. On filtered results, set `useQueryParams` on
  `@frontend/src/components/Pagination.tsx` to keep the current query in page links.
- `@frontend/src/components/search/SearchPanel.tsx` places filters beside
  results at the medium breakpoint and inside a disclosure on narrow screens.
  Keep the same filters in both layouts.
- Use `@frontend/@/components/ui/tabs.tsx` for panels within a view. It has
  horizontal and vertical layouts. `@frontend/src/components/Tabs.tsx` is a
  separate implementation with optional counts and an animated selection.
  `@frontend/src/components/MultiToggle.tsx` switches between options and
  includes a compact listbox layout. Check whether a change affects a panel,
  a filter or the current page before choosing among them.

### Actions and form controls

- Use the default button for the main action, `secondary` or `outline` for
  alternatives, and `destructive` for deletion. Give icon-only buttons an
  accessible name. The variants live in `@frontend/@/components/ui/button.tsx`.
  `@frontend/@/components/ui/button-group.tsx` joins adjacent controls and
  keeps the focused button's outline visible at their shared edge.
- Compose a label, description and error with `@frontend/@/components/ui/field.tsx`
  and `@frontend/@/components/ui/label.tsx`. Use `@frontend/@/components/ui/input.tsx`
  for one line and `@frontend/@/components/ui/textarea.tsx` for several.
  For a donation, use `@frontend/src/components/payment/DonationInput.tsx`
  with the currency controls rather than treating an amount as plain text.
- Use `@frontend/@/components/ui/checkbox.tsx` for independent choices,
  `@frontend/@/components/ui/radio-group.tsx` for one choice among visible
  options, and `@frontend/@/components/ui/switch.tsx` for an on/off setting.
  Keep the label visible in both states.
- `@frontend/@/components/ui/native-picker.tsx` opens the platform's select
  menu. `@frontend/@/components/ui/select.tsx` renders a styled option list.
  Compare the existing `@frontend/src/components/FlathubListbox.tsx` before
  adding another picker. For a list readers filter by typing, use
  `@frontend/src/components/Combobox.tsx`.
- Use `@frontend/@/components/ui/dropdown-menu.tsx` for a menu of commands.
  A picker displays the current value after it closes; a command menu runs
  the chosen action.

### Dialogs, disclosures and feedback

- `@frontend/src/components/Modal.tsx` provides a titled dialog.
  `@frontend/src/components/ConfirmDialog.tsx` adds a prompt, a cancel
  action and a named confirmation action. For moderation detail that opens
  alongside a review, see `@frontend/src/components/SlideOver.tsx`.
- To expand details in place, compare `@frontend/src/components/Disclosure.tsx`
  with `@frontend/@/components/ui/disclosure-card.tsx`. The latter uses a
  native summary row and can display a count while collapsed. Use
  `@frontend/@/components/ui/tooltip.tsx` for a short explanation, not for
  instructions a reader must follow.
- Put a field error beside its input. `@frontend/src/components/InlineError.tsx`
  announces the error as an alert. Use `@frontend/@/components/ui/alert.tsx`
  for a message that needs to stay on the page and `@frontend/@/components/ui/sonner.tsx`
  for a temporary notification after an action.
- `@frontend/@/components/ui/badge.tsx` has a static variant for labels that
  don't respond to clicks. Use `@frontend/@/components/ui/skeleton.tsx` when
  the final layout is known. Use `@frontend/src/components/Spinner.tsx` for
  work in progress when there is no content shape to reserve.

### Tables, charts and workspaces

- `@frontend/@/components/ui/table.tsx` keeps wide tables in their own
  horizontal scroll area. Use `@frontend/@/components/ui/separator.tsx` for
  a divider between groups. For build pages, reuse the header, metadata grid and table styles in
  `@frontend/styles/main.css`. The build workspace has its own muted text
  and primary colors for dense tables.
- For permission reviews, compare changes in
  `@frontend/src/components/moderation/PermissionDiffTable.tsx`. Keep the
  decision visible as text with `@frontend/src/components/moderation/PermissionOutcomeBadge.tsx`.
- Use `@frontend/src/components/charts/chart.tsx` for shared chart styling.
  `@frontend/@/components/ui/country-map.tsx` gives countries with no data
  a separate fill. Keep that distinction when formatting the tooltip:
  a missing count and a count of zero mean different things.
- Sign-in provider choices live in `@frontend/src/components/login/Providers.tsx`.
  Use the provider's logo for sign-in and `@frontend/src/components/user/Avatar.tsx`
  for a person. The avatar uses a name-based image when the account has no photo.
  `@frontend/src/components/setup/Distros.tsx` groups distribution choices
  for setup; keep these distinct from apps in the catalog.

## Do's and don'ts

Compare pages that support the same task. Check both themes, a narrow
viewport, keyboard focus and a long translated label.

Start with these existing differences:

- The default text input is 48px tall with 12px corners. The native picker
  is 44px tall with 8px corners, and the default styled select is 36px tall
  with 6px corners. Compare them side by side in a form before overriding
  heights or choosing a picker solely for its size.
- The default 14px button label has a contrast ratio of 3.23:1 on Celestial
  blue. Normal text needs 4.5:1. Compare the same label on the build
  workspace's darker blue in light mode.
- In dark mode, `@frontend/@/components/ui/card.tsx` uses Arsenic, while the
  `card` token specifies Dark Gunmetal. Compare a catalog card and a panel
  against the same page background before choosing a color for a new card.
- `@frontend/src/components/payment/transactions/TransactionDetails.tsx` uses
  Tailwind green, blue and yellow for payment states. Compare those colors
  with Flathub's status colors before adding a state. Keep the translated
  labels and icons with either palette.
- `@frontend/src/components/application/ApplicationCard.tsx` uses `ml-auto`
  for optional content at the end of the card. Check whether it reaches the
  left edge in a right-to-left result.
