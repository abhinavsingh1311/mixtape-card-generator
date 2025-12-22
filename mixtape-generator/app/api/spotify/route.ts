import { NextRequest, NextResponse } from "next/server";

interface SpotifyResponse {
    title: string;
    artist: string;
    image: string;
    tracks: string[];
    externalUrl: string;
}

interface ErrorResponse {
    error: string;
}

interface SpotifyArtist {
    name: string;
}

interface SpotifyTrack {
    name: string;
}

interface SpotifyPlaylistTrack {
    track: {
        name: string;
    };
}

const not_base_url = "https://api.spotify.com/v1";
const TOKEN_URL = "https://accounts.spotify.com/api/token";


// type TrackItem = { name: string };


export async function POST(request: NextRequest) {
    try {
        //get sptify url
        const { spotifyUrl } = await request.json();

        if (!spotifyUrl || typeof spotifyUrl !== "string") {
            return NextResponse.json({ error: 'SpotifyUrl is required' }, { status: 400 });
        }

        //extract id
        // const spotifyMatch = spotifyUrl.match(/spotify\.com\/(track|album|playlist)\/([a-zA-Z0-9]+)/);
        const spotifyMatch = spotifyUrl.match(/spotify\.com\/(track|album|playlist)\/([^/?]+)/);

        if (!spotifyMatch) {
            return NextResponse.json({ error: 'Invalid Spotify Url' }, { status: 400 });
        }

        const [, type, id] = spotifyMatch;

        //get spotify access token
        const access_token = await getAccessToken();

        const res = await fetch(`${not_base_url}/${type}s/${id}`, {
            headers: { Authorization: `Bearer ${access_token}` },
        });

        if (!res.ok) {
            throw new Error('Spotify resource not found');
        }

        const spotifyData = await res.json();

        //extract type needed
        let title = "";
        let artist = "";
        let image = '';
        let tracks: string[] = [];

        if (type === 'track') {
            title = spotifyData.name;
            artist = spotifyData.artists.map((a: SpotifyArtist) => a.name).join(', ');
            image = spotifyData.album.images[0]?.url || '';
        } else if (type === 'album') {
            title = spotifyData.name;
            artist = spotifyData.artists.map((a: SpotifyArtist) => a.name).join(', ');
            image = spotifyData.images[0]?.url || '';
            tracks = spotifyData.tracks.items.slice(0, 10).map((t: SpotifyTrack) => t.name);
        } else if (type === 'playlist') {
            title = spotifyData.name;
            artist = spotifyData.owner.display_name;
            image = spotifyData.images[0]?.url || '';
            tracks = spotifyData.tracks.items
                .slice(0, 10)
                .map((t: SpotifyPlaylistTrack) => t.track.name)
                .filter((name: string) => name);
        }
        //extract releavant info

        return NextResponse.json({
            title,
            artist,
            image,
            tracks,
            externalUrl: spotifyData.external_urls.spotify,
        } as SpotifyResponse);
    }
    //catch
    catch (error) {
        console.error('Failed to fetch the spotify API');
        return NextResponse.json({
            error: error instanceof Error ?
                error.message : 'Failed to fetch spotify data'
        } as ErrorResponse,
            { status: 500 }
        );
    }
}





/***
 * get access tokens from the header via client authentication
 */
async function getAccessToken() {
    const clientId = String(process.env.SPOTIFY_CLIENT_ID || '').trim();
    const clientSecret = String(process.env.SPOTIFY_CLIENT_SECRET || '').trim();

    if (!clientId || !clientSecret) {
        throw new Error('Missing Spotify client credentials');
    }

    const basic = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');
    const response = await fetch(TOKEN_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            Authorization: `Basic ${basic}`, // single-line, no newlines
        },
        body: 'grant_type=client_credentials',
    });

    if (!response.ok) {
        throw new Error("Failed to authenticate with Spotify");
    }

    const data = await response.json();
    return data.access_token as string;
}

