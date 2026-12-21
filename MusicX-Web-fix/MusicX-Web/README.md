# MusicX Web

MusicX Web is a Next.js + React adaptation of selected Metrolist 14.2.0 product ideas. It is a fresh web implementation and does **not** port Metrolist's YouTube InnerTube, stream extraction, PoToken, SABR, cookie/session, or account-authentication code.

## Features
- Audius search, trending and stream playback
- Internet Archive audio-item discovery (opens the original archive item; rights vary by item)
- iTunes catalog search (store links only; no playback of Apple preview samples)
- Radio Browser station search and playback
- Local favorites, playlists, listening history and user-provided lyrics/LRC
- Player controls: play/pause, seek, volume, previous/next, shuffle and repeat
- Listen Together prototype: BroadcastChannel sync between tabs in the same browser profile; not cross-device realtime
- Music recognition through optional AudD server-side API token
- Responsive Soft Aesthetic UI

## Run locally
Requires Node.js 20 or newer.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Optional music recognition
Set `AUDD_API_TOKEN` in `.env.local` or Vercel Project Settings → Environment Variables. Never use a `NEXT_PUBLIC_` prefix for this token. The recognition endpoint uploads a short user-recorded clip to AudD; obtain and use a token only after reviewing the provider's terms and pricing.

## Deploy to Vercel
Import this folder/repository into Vercel. Framework detection should select Next.js automatically. Build command: `npm run build`. Add `AUDD_API_TOKEN` only if recognition is desired. All other features work without credentials.

## Data & privacy
- Favorites, playlists, recent history and custom lyrics are stored in browser LocalStorage.
- No user account or application database is required.
- Search queries are sent to the selected provider.
- Recognition audio is sent to AudD only after the user explicitly starts recognition and only when a server token is configured.
- Listen Together currently syncs only between tabs sharing the same browser profile and room code. A hosted realtime service is required for cross-device rooms.

## Provider notes
- Audius: read-only catalog/search/trending/stream endpoints. Respect Audius API terms and content restrictions.
- Internet Archive: search results link to archive.org. Check each item's rights/license before reuse; availability does not imply permission to redistribute.
- Apple/iTunes: results are metadata/store links. Apple's promotional preview and artwork terms impose placement, attribution and use restrictions; this app avoids preview playback.
- Radio Browser: station streams are supplied by independent broadcasters; station availability and rights are controlled by each station.
- AudD: optional third-party recognition service. Its API token is server-side only.

## Metrolist source audit & GPL-3.0
The supplied Metrolist 14.2.0 source identifies itself as a Material Design YouTube Music client for Android, iOS and desktop. Its repository is Kotlin Multiplatform/Compose with Android, desktop and iOS targets. Relevant shared modules include playlist mutations/importers, lyrics repository/UI, playback state and YouTube API/playback extraction components.

This project reimplements selected product concepts in a separate Next.js/React codebase. No Metrolist source files or YouTube internal API/extraction implementation are copied into this project. The upstream GPL-3.0 license text is included as `LICENSE-METROLIST-GPL-3.0.txt` for provenance/reference. If you later copy/adapt actual GPL-covered source code or distribute a derivative covered work, preserve notices, mark modifications, provide corresponding source, and comply with GPL-3.0. This README does not replace legal advice.

Upstream project: https://github.com/MetrolistGroup/Metrolist
