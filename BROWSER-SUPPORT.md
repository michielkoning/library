# Browser support

The library targets current Chromium, Firefox and WebKit engines. CSS and HTML
features marked [Baseline Limited availability](https://web.dev/baseline)
are welcome. Check that the underlying interaction remains usable when an
enhancement is missing. Identical styling across engines is optional.

## Tested behavior

These are Playwright desktop engine versions on macOS, not minimum versions.
The checks used the production JS and CSS with reduced motion enabled.

| Interaction | Chromium 161 | Firefox 162 | WebKit 27.2 |
| --- | --- | --- | --- |
| Carousel | CSS arrow buttons, markers and keyboard scrolling | Keyboard scrolling | Keyboard scrolling |
| Popover | Positioned above trigger | Positioned above trigger | Positioned above trigger |
| Select | Customizable picker | Native picker | Customizable picker |
| Dialog | Open and close commands | Open and close commands | Open and close commands |

WebKit testing covers the engine. Mobile browsers and shipping Safari builds
were outside this check.

## Repeat the checks

1. Build with `pnpm build` and load the package with both stylesheets.
2. Render three full-width carousel items. Tab to the list and press Right and
   Left to scroll between items. Where the generated chevrons appear, click
   each stroke and check the scroll position. Other engines retain horizontal
   overflow and scroll snapping without the extra buttons or markers.
3. Give a popover room above its trigger. Focus the trigger, then press Enter
   if focus alone did not open it. Check the popover sits above the trigger
   and overlaps its horizontal extent. Escape should dismiss it.
4. Choose the second option in a select and verify its value and label.
   Browsers without `appearance: base-select` retain the native control.
5. Activate a button with `command="show-modal"` and the dialog ID in
   `commandfor`. Activate the dialog close button with Enter. On older
   engines without command support, consumers can use the native
   `showModal()` and `close()` methods.

## CSS build warnings

Lightning CSS reported 15 selector warnings in this build. Inspect
`dist/index.css` after toolchain upgrades. The minifier preserved
`::scroll-button()`, `::scroll-marker-group`, `::scroll-marker` and
`:target-current`, including the scoped selectors. Chromium rendered the
arrows and markers from the minified stylesheet. ScrollSpy links remain
normal fragment links where the current-section highlight is unavailable.
