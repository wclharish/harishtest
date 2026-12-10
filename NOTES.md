# Theme changes

Two features were added: a static desktop search field, and an announcement bar with left links, a Trade Account link, and a currency selector. Text for both is edited in the Shopify theme editor.

## 1. Static desktop search

On screens 750px and wider, the header search icon is replaced by an always-visible pill field. Placeholder: "Search by product code or product name". Typing shows product suggestions in a dropdown under the field. Clicking away closes the dropdown. Enter opens the search results page.

Below 750px, and on the compact touch header, the search icon still opens the existing search popup.

The popup and the search results page still use the shorter placeholder "Search".

### Files

- `snippets/search.liquid` — desktop pill field, dropdown styles, mobile icon button kept
- `sections/header.liquid` — passes a unique input id for the header search and the drawer search
- `locales/en.default.json` — new string `search_input_placeholder_header`
- `assets/predictive-search.js` — empty-state prefetch runs only inside the search popup, not on the inline field

### Settings

No new header setting. Search still uses the existing header settings:

- Show search
- Search position (left or right)
- Search row (top or bottom)

The pill sits in that same slot, about 360px wide.

## 2. Announcement bar

The bar is no longer a centered rotating message. It is a single row:

- Left: announcement blocks, separated by `|`
- Right: Trade Account text/link, then a currency selector such as `GBP £`

The currency list comes from Shopify Markets. Choosing a country switches the store currency.

### Files

- `sections/header-announcements.liquid` — bar layout, Trade Account, currency dropdown, theme editor settings
- `blocks/_announcement.liquid` — each block is one left-side item (text, link, color). Slideshow markup removed
- `sections/header-group.json` — default content for this bar
- `snippets/localization-form.liquid` — form and country ids are unique per section, so the header and the bar can both show a currency selector
- `locales/en.default.schema.json` — editor labels for the new settings

### Theme editor settings

Open the header group, then the announcement bar.

Left side, one block per item:

- Text
- Link
- Text color

Defaults:

- Contact, color `#D71697`, link `/pages/contact`
- Order line: `02030699333`

Right side, section settings:

- Trade account text (default `Trade Account`)
- Trade account link
- Show currency selector (default on)

Appearance settings that remain: section width, background, divider, and padding. The auto-rotate speed setting was removed because the bar no longer rotates.

## Already in the working tree, not part of these two features

- `scss/layout/_header.scss` — header side padding and menu link color `#D71697`
- `assets/theme.css` — compiled output of that SCSS
