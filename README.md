This setup moved to [itsmeares/homelab](https://github.com/itsmeares/homelab/tree/main/apps/jellyfin). This repo is no longer updated.

# jellyfin-setup

Sanitized, versioned record of the **running Jellyfin 12.4** frontend setup. This repository documents the effective CSS, JavaScript Injector scripts, SmartLists definitions, and plugin versions. It is not a backup of Jellyfin's `/config` directory.

## Current stack

| Component | Installed version / state | Purpose |
| --- | --- | --- |
| Jellyfin | 12.4.0 | Server and web client |
| Abyss theme | Official upstream `v1.2.3` | Jellyfin 12 custom CSS |
| Media Bar Enhanced | 3.13.1.0 | Home hero and trailers |
| Jellyfin Enhanced | 12.19.0.0 | Frontend integrations |
| SmartLists | 12.3.1.0 (stable) | Four automatic Home collections |
| JavaScript Injector | 4.2.0.0 | Custom Home sections and visuals |
| Media Cleaner | 3.8.0.120000 | Manually tagged Leaving Soon with a 14-day notice, daily cleanup |
| Seasonals | 3.5.0.0 | Seasonal effects |

See [docs/plugins.md](docs/plugins.md) for the other loaded plugins and details.

## Current Home sections

The [`02 - SmartLists Home`](javascript/02-smartlists-home.js) Injector script renders four SmartLists collections plus the Media Cleaner **Leaving Soon** collection. The Leaving Soon posters show **English deadline badges** (such as `14 days left`) from the plugin's actual deadline API, without assuming the tag was added 14 days before deletion.

Leaving Soon items are selected **manually** by adding the exact Jellyfin tag `leaving-soon` to a movie or series. Automatic eligibility by age or watch history is not intended. The `Media Cleaner cleanup` scheduled task has a **daily trigger at 04:00 UTC and it is enabled**: matching files can be deleted. Review the rules before changing tags.

## Start here

- [Setup](docs/setup.md) — how the present configuration fits together
- [Plugin stack](docs/plugins.md) — installed versions, including Media Cleaner
- [Injector scripts](javascript/README.md) — current script order and functionality
- [SmartLists](smartlists/README.md) — four SmartLists plus the separate Leaving Soon collection
- [Third-party notices](THIRD_PARTY_NOTICES.md)

## Repository layout

```text
css/          Active Custom CSS
javascript/   JavaScript Injector scripts
smartlists/   Sanitized definitions of the four SmartLists
docs/         Current setup and plugin documentation
```

## Privacy and compatibility

Never commit raw Jellyfin configuration, personal media metadata, account names or IDs, tokens, credentials, private hostnames/URLs, or Leaving Soon state databases here. Runtime state stays on the server.

Target: Jellyfin 12.4 server and its web interface. Upstream Abyss v1.2.3 introduced Jellyfin 12 support, but upstream's published testing matrix does not expressly certify 12.4.
