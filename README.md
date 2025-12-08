# Mixtape Card Generator

Users paste Spotify links and generate a shareable mixtape card.

## System Design

### Project Overview

- Users paste a Spotify playlist, album, or track link
- App fetches metadata from Spotify API (cover art, song titles, artists, duration)
- Generates a beautiful, shareable "mixtape card" (image or interactive card)
- User can download as image, share via link, or copy to clipboard

### Tech Stack

| Component | Technology | Notes |
|-----------|-----------|-------|
| Frontend | Next.js + React | Modern UI framework |
| Styling | Tailwind CSS + Canvas/HTML2Canvas | Responsive design & image generation |
| Backend | Next.js API Routes | Secure Spotify API calls |
| Database | None (SQLite optional for Phase 2) | Not required for MVP |
| Spotify Integration | Spotify Web API | Free tier read-only access |
| Deployment | Vercel | Seamless Next.js deployment |

### Architecture Flow

```
USER BROWSER
    ↓
React Component: Spotify Link Input
  - Input field for Spotify URL
  - URL format validation
  - Trigger API call to /api/spotify
    ↓
Mixtape Card Display Component
  - Album/playlist art
  - Title + artist list
  - Beautiful Tailwind styling
    ↓
Download / Share Action Buttons
  - Download as PNG (html2canvas)
  - Copy shareable link (URL with query params)
    ↓
NEXT.JS API ROUTE: /api/spotify
  - Parse Spotify URL → extract ID
  - Fetch metadata via Spotify Web API
  - Return: title, artists, image, tracks, duration
  - Handle errors gracefully
    ↓
SPOTIFY WEB API (External)
  - GET /v1/tracks/{id}
  - GET /v1/albums/{id}
  - GET /v1/playlists/{id}
```

### Core Features

#### MVP (Must Have)
- Paste Spotify link → fetch metadata
- Display mixtape card (album art, title, artist)
- Download as PNG image
- Shareable link (URL-encoded, no database)

#### Phase 2 (Nice to Have)
- Custom text overlay (user's name, date)
- Multiple card design templates
- Social media share buttons
- Top 5 tracks display from playlist

#### Out of Scope
- User accounts / authentication
- Save collections
- Real-time Spotify sync

### User Flow

```
1. User lands on homepage
2. Sees input: "Paste your Spotify link here"
3. Pastes: https://open.spotify.com/track/3n3Ppam7vgaVa1iaRUc9Lp
4. Frontend validates URL format
5. Sends POST request to /api/spotify with URL
6. Backend extracts track ID and calls Spotify API
7. Spotify returns: { title, artist, image, duration, tracks[] }
8. React renders Mixtape Card with data
9. User sees card with album art, title, artist, duration
10. User clicks "Download" → html2canvas converts to PNG
    OR "Share" → generates link with compressed data
```