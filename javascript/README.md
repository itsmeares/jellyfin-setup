# JavaScript Injector

These are the custom Injector entries preserved from the working Jellyfin setup. They are kept as separate snippets so the live configuration is easy to compare with the repository.

The Home customisation stack is handled by the four numbered entries below. `notifysync-loader.js` is kept alongside them for the NotifySync integration.

## Load order

| Order | Injector name | File | Purpose |
| ---: | --- | --- | --- |
| 1 | `NotifySync Loader` | [`notifysync-loader.js`](notifysync-loader.js) | Loads the NotifySync frontend script when that integration is enabled |
| 2 | `01 - RS Home Core` | [`01-rs-home-core.js`](01-rs-home-core.js) | Core Home tweaks, including hiding the default My Media row |
| 3 | `02 - SmartLists Home` | [`02-smartlists-home.js`](02-smartlists-home.js) | Renders four SmartLists rows plus Media Cleaner's Leaving Soon collection, including English deadline badges |
| 4 | `03 - Provider Libraries` | [`03-home-hubs.js`](03-home-hubs.js) | Adds Streaming Services and Studios hubs, including their browsing modals |
| 5 | `04 - Up Next Artwork` | [`04-up-next-artwork.js`](04-up-next-artwork.js) | Adds episode artwork and Abyss styling to Jellyfin's stock Up Next dialog while preserving its countdown, autoplay, Start Now, and Hide behavior |
| 6 | `Media Cleaner — Leaving Soon item menu` | [`leaving-soon-item-menu.js`](leaving-soon-item-menu.js) | Loads Media Cleaner's Leaving Soon entry in the item menu |

`03 - Provider Libraries` is the old name of the Injector entry. The script itself has since grown into the Home Hubs implementation, but keeping the entry name documented makes it easier to match this repository against the running server.

## Keeping this in sync

When a snippet changes on the live server, export the working Injector configuration and update the matching file here. The goal is to preserve what actually works, not a reconstruction of what the script was supposed to contain.

The exported scripts in this repository contain no API keys, passwords, access tokens, session tokens, or private server URLs. Keep private values out of future exports as well.

The collections used by `02 - SmartLists Home` are documented in [smartlists/README.md](../smartlists/README.md).

## Leaving Soon poster countdown

The `02 - SmartLists Home` script also looks up the collection named `Leaving Soon` that **Media Cleaner** publishes. This is not a SmartLists-generated collection. Posters display English status/countdown badges (for example `14 days left`, `Due now`, `Protected`).

To display the actual deadline without guessing, the script uses the authenticated Media Cleaner endpoint:

```text
GET /MediaCleaner/LeavingSoon/Collections/{collectionId}/Cards
```

The API provides `DeleteAfterUtc` and notice status. If the endpoint fails, the script leaves the badge off rather than inventing a deadline. Jellyfin's poster cards must remain `position: absolute` (verified in the browser); changing the image container to `position: relative` collapses the posters to height 0.

The installed version is Media Cleaner 3.8.0.120000. Its daily cleanup trigger is enabled; see [setup details](../docs/setup.md).
