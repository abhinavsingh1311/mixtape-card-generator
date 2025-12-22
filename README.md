# 🎵 Mixtape Card Generator

Turn your favorite Spotify tracks, albums, and playlists into beautiful, shareable mixtape cards.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38B2AC?logo=tailwind-css)
![License](https://img.shields.io/badge/License-MIT-green)

## Features

- **Paste & Generate** – Simply paste any Spotify link (track, album, or playlist)
- **Beautiful Cards** – Auto-generates styled cards with album art, title, and top tracks
- **Download as PNG** – Save your mixtape card as an image to share anywhere
- **Open in Spotify** – Quick link back to the original content
- **Mobile Responsive** – Works seamlessly on desktop and mobile devices

## Demo

![Mixtape Card Example](mixtape-generator/public/Screenshot 2025-12-22 041523.png)

**Live Demo:** [get mixtape here](https://somemixtapes.com)

## Tech Stack

- **Framework:** Next.js 16 with React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Image Generation:** html2canvas
- **API:** Spotify Web API
- **Deployment:** Vercel

## Getting Started

### Prerequisites

- Node.js 18+ 
- Spotify Developer Account ([Create one here](https://developer.spotify.com/dashboard))

### Installation

1. **Clone the repository**
```bash
   git clone https://github.com/yourusername/mixtape-card-generator.git
   cd mixtape-card-generator/mixtape-generator
```

2. **Install dependencies**
```bash
   npm install
```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
```env
   SPOTIFY_CLIENT_ID=your_client_id
   SPOTIFY_CLIENT_SECRET=your_client_secret
```

4. **Run the development server**
```bash
   npm run dev
```

5. **Open [http://localhost:3000](http://localhost:3000)** in your browser

## Usage

1. Copy a Spotify link (track, album, or playlist)
2. Paste it into the input field
3. Click **Generate**
4. Download your card or open in Spotify

**Supported link formats:**
```
https://open.spotify.com/track/3n3Ppam7vgaVa1iaRUc9Lp
https://open.spotify.com/album/4aawyAB9vmqN3uQ7FjRGTy
https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M
```

## Roadmap

- [x] Basic card generation
- [x] PNG download
- [x] Mobile responsive design
- [ ] Custom text overlay (name, date)
- [ ] Multiple card templates
- [ ] Social media share buttons

## Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [Spotify Web API](https://developer.spotify.com/documentation/web-api)
- [html2canvas](https://html2canvas.hertzen.com/)
- [Next.js](https://nextjs.org/)
