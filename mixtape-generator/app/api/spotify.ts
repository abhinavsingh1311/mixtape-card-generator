import { NextApiRequest, NextApiResponse } from "next";


const not_base_url = "https://api.spotify.com/v1";
const base_url = "https://accounts.spotify.com/api/token";


type TrackItem = { name: string };


export default async function handler(request: NextApiRequest, response: NextApiResponse) {
    //check if method allowed
    if (request.method != 'POST') { return response.status(405).json({ error: 'Method not allowed.' }) };

    //get sptify url
    const { spotifyUrl } = request.body;

    //extract id
    const id = getSpotifyID(spotifyUrl);
    const type = getSpotifyType(spotifyUrl); //track || playlist || album;

    if (!id || !type) {
        return response.status(400).json({
            error: "Invalid Spotify ID"
        });
    }

    //try
    try {
        //get spotify access token
        const access_token = get_Access_Token();

        //call spotify api
        const data = await fetch(`${not_base_url}/${type}s/${id}`, {
            headers: { Authorization: `Bearer ${access_token}` },
        }).then(r => r.json());

        //extract releavant info
        const result = {
            title: data.name,
            artist: type === 'track' ? data.artists[0].name : data.owner.display_name,
            image: data.images[0]?.url,
            tracks: data.tracks?.items?.map((t: TrackItem) => t.name) || [],
            externalUrl: data.external_urls.spotify,
        };

        response.status(200).json(result);
    }
    //catch
    catch {
        response.status(500).json({ error: 'Failed to fetch the spotify API' });
    }
};




/***
 * get access tokens from the header via client authentication
 */
async function get_Access_Token() {
    const response = await fetch(base_url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            Authorization: `Basic
            ${Buffer.from(`${process.env.SPOTIFY_CLIENT_ID}:${process.env.SPOTIFY_CLIENT_SECRET}
            `).toString('base64')}`,
        },
        body: 'grant_type=client_credentials',
    });

    const data = await response.json();
    return data.access_token;
}

const getSpotifyID = (url: string) => {
    const match = url.match(/(?:spotify\.com\/)([a-z]+)\/([a-zA-Z0-9]+)/);

    return match?.[2];

}


const getSpotifyType = (url: string) => {
    const match = url.match(/\/([a-z]+)\//);
    return match?.[1];
}

