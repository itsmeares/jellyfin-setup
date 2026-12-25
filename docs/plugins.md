# Plugins

Versions read from the running Jellyfin 12.4.0 server in December 2026.

| Component | Version / state | Notes |
| --- | --- | --- |
| Jellyfin | 12.4.0 | Current Docker server |
| Media Bar Enhanced | 3.13.1.0 | Home hero/trailers |
| Jellyfin Enhanced | 12.19.0.0 | Frontend enhancements and integrations |
| SmartLists | **12.3.1.0**, stable | Four SmartLists collections rendered by JS Injector |
| JavaScript Injector | 4.2.0.0 | Home and Leaving Soon scripts |
| **Media Cleaner** | **3.8.0.120000** | Leaving Soon notices and cleanup |
| Fanart | 15.0.0.0 | Metadata |
| Intro Skipper | 12.0.8.0 | Intro skipping |
| JellyChat | 3.1.0.0 | [Own project](https://github.com/itsmeares/jellychat) |
| NotifySync | 6.0.2.0 | Notifications |
| Seasonals | 3.5.0.0 | Seasonal visuals |
| TMDb Box Sets | 15.0.0.0 | Movie collections |
| Trakt | 33.0.0.0 | Trakt integration |
| TMDb / Studio Images / OMDb / MusicBrainz / ListenBrainz Similarity Provider / AudioDB | Bundled with server | Built-in metadata plugins |
| Abyss theme | [AumGupta/abyss-jellyfin `v1.2.3`](https://github.com/AumGupta/abyss-jellyfin/releases/tag/v1.2.3) | Imported from a pinned CDN URL in `css/custom.css` |

## Repositories and fork policy

- Official Jellyfin manifest: `https://repo.jellyfin.org/files/plugin/manifest.json`
- SmartLists: migrated from its unstable repository to the upstream **stable** manifest; running 12.3.1.0
- Media Cleaner: 3.8.0.120000 installed. The earlier [itsmeares fork](https://github.com/itsmeares/jellyfin-plugin-media-cleaner/tree/feature/active-playback-leaving-soon) build (3.7.1.120000) is no longer the one loaded.
- Abyss: official upstream v1.2.3 is active; the old Jellyfin 12 compatibility CSS fork is no longer referenced.
- JavaScript Injector 4.2.0.0 and NotifySync 6.0.2.0 are on official Jellyfin 12-capable builds. A fork merely existing on GitHub does not mean it is actively deployed.

## Media Cleaner: active Leaving Soon behavior

The user manually applies exact metadata tag `leaving-soon` to a **movie** or the **series-level** record. Two configured deletion rules use that tag: movies, and episodes with **complete series** deletion scope. The Leaving Soon notice is **14 days**. The plugin publishes a Leaving Soon collection, and the `02 - SmartLists Home` Injector script reads its actual `DeleteAfterUtc` values to display English poster badges.

The installed build has no reference to Jellyfin playback sessions, so the fork protection against deleting something while it is being played appears to be missing.

**Current safety state:** The `Media Cleaner cleanup` scheduled task has a **daily trigger at 04:00 UTC and it is enabled**: matching files can be deleted. Review the rules before changing tags. Manual tagging is the only intended selection method.

Sonarr and Radarr have `Unmonitor Deleted Episodes` / `Unmonitor Deleted Movies` enabled. This does not necessarily stop Sonarr from monitoring future episodes of a series; manage series monitoring separately when necessary.

## Home/theme

Media Bar Enhanced handles hero/trailers, so Abyss Spotlight and Abyss Home section reordering stay off. The custom Home rows use Injector scripts; Seasonals runs separately. The primary theme is `css/custom.css`, with upstream Abyss pinned to v1.2.3 and a local iPad landscape override.

All credentials, private URLs, live XML config and the plugin's `state-v1.db` must stay out of this repository.
