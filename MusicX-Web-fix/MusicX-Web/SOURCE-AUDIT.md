# Metrolist 14.2.0 source audit (uploaded archive)

## Repository structure observed
- Android, desktop and iOS application targets
- Shared Kotlin Multiplatform source and Compose UI
- Shared playlist/library mutation and import flows
- Lyrics repository, provider search, display and editing components
- YouTube API, stream resolution, PoToken and SABR-related playback components
- README documents YouTube Music access and warns that using Metrolist to access YouTube Music may violate YouTube Terms of Service
- Root `LICENSE` contains GNU General Public License version 3, dated 29 June 2007

## Web adaptation decisions
| Metrolist capability / idea | MusicX Web implementation | Notes |
|---|---|---|
| Player | Native HTML audio player | Only plays provider stream URLs exposed for web use |
| Library / playlists | LocalStorage | No login or remote database |
| Lyrics | User-supplied text/LRC | No scraping or unauthorized lyric reproduction |
| Music discovery | Audius, Internet Archive, iTunes catalog, Radio Browser | Provider-specific restrictions apply |
| Listen Together | BroadcastChannel prototype | Same browser profile tabs only; no claim of cross-device sync |
| Music recognition | Optional AudD API route | Requires server-side token and user microphone permission |
| Soft Aesthetic UI | New CSS/React interface | Original implementation |

## Explicitly excluded
- YouTube InnerTube/private endpoints
- YouTube Music stream extraction and SABR playback
- PoToken generation or bypass logic
- Cookie/session/account token handling
- Unofficial authentication or access-control workarounds
- Copying Kotlin/Compose source into the web app

## GPL notes
This web app is a separate reimplementation of selected concepts and does not copy Metrolist source code. The upstream GPL-3.0 text is retained for provenance. If actual source code from Metrolist is later copied or adapted, the resulting covered work must be assessed and distributed under GPL-3.0 obligations, including modification notices and corresponding source availability where required.
