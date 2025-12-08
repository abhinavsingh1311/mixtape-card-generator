"use client"
import React, { useState } from "react"
import MixtapeCard from "./mixtape-card";

interface CardData {
    title: string;
    artist: string;
    image: string;
    tracks: string[];
    externalUrl: string;
};

export default function SpotifyInputForm() {
    const [url, setUrl] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [data, setData] = useState<CardData | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        setError('');
        setData(null);
        setLoading(true);
        try {
            const response = await fetch('/api/spotify', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ spotifyUrl: url })
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Invalid Spotify link');
            }

            const result: CardData = await response.json();
            setData(result);
            setUrl('');
        }
        catch (ex) {
            setError('Failed to fetch the api , check spotify and try again!');
        }
        finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-lg mx-auto p-4 sm:p-8">
            <h1 className="text-2xl sm:text-4xl font-bold mb-4 text-center">
                Mixtape Generator
            </h1>

            <p className="text-center text-gray-600 mb-6 text-sm sm:text-base">
                Paste a spotify link to create a shareable mixtape card!
            </p>

            <form onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-2 mb-6">
                <input type="text"
                    placeholder="Paste Spotify link..."
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    className="flex-1 px-4 py-2 border rounded-lg bg-gray-800
                    border-green-500 
                    focus:outline-none text-white placeholder-gray-500
                    focus:ring-2 focus:ring-green-500"
                />
                <button
                    type='submit'
                    disabled={loading || !url.trim()}
                    className="px-6 py-2 sm:px-8 sm:py-3 bg-green-500 hover:bg-green-600 rounded-lg 
                    font-semibold disabled:cursor-not-allowed transition-colors">
                    {loading ? 'Loading...' : 'Generate'}
                </button>
            </form>

            {loading && (
                <div className="text-center">
                    <div className="inline-block animate-spin">&#x29D7;</div>
                    <p className="text-gray-400 mt-2">Fetching your mixtape</p>
                </div>
            )}
            {error && <p className="text-red-500 text-center mb-4">{error}</p>}

            {data && !loading && (
                <div className="animate-fadeIn">
                    <MixtapeCard {...data} />
                </div>
            )}
        </div>
    );
}