
"use client"

import { useRef } from "react";
import html2canvas from 'html2canvas';

interface MixtapeCardProps {
    title: string;
    artist: string;
    image: string;
    tracks: string[];
    externalUrl: string;
};

export default function MixtapeCard({ title, artist, image, tracks,
    externalUrl,
}: MixtapeCardProps) {

    const cardRef = useRef<HTMLDivElement>(null);

    //fnction to download card
    const downloadCard = async () => {
        if (!cardRef.current) return;
        try {
            const canvas = await html2canvas(cardRef.current, {
                scale: 2,
                backgroundColor: null,
            });
            const link = document.createElement('a');
            link.href = canvas.toDataURL('images/png');
            link.download = `${title.replace(/\s+/g, '-')}-mixtape.png`;
            link.click();
        }
        catch (ex) {
            console.log('Failed to download: ', ex);
        }
    };
    //html compoents
    return (
        <div className="flex flex-col items-center gap-8">
            <div
                ref={cardRef}
                className="w-96 h-auto bg-gradient-to-br from-purple-900 via-purple-800 to-black rounded-lg
                p-8 text-center text-white shadow-2xl shadow-2xl border border-purple-700"
            >
                {/**album art */}
                {image && (
                    <img src={image} alt={title}
                        className="w-64 h-64 rounded-lg mx-auto mb-6 shadow-lg object-cover" />
                )}

                <h2 className="text-3xl font-bold mb-2 line-clamp-2">{title}</h2>
                <p className="text-lg text-gray-300 mb-4">{artist}</p>

                {tracks.length > 0 && (
                    <div className="text-left text-sm text-gray-400 space-y-1">
                        <p className="text-xs uppercase tracking-widest text-gray-500 mb-3">Top Tracks</p>
                        {tracks.map((track, idx) => (
                            <p key={idx} className="truncate">{idx + 1} - {track}</p>
                        ))}
                    </div>
                )}
            </div>

            {/*action button*/}

            <div className="flex gap-4">
                <button
                    onClick={downloadCard}
                    className="px-6 py-2 bg-green hover:bg-green-600 rounded-lg font-semibold
                    transistion-colors">
                    Download Card
                </button>
                <a
                    href={externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-8 py-3 bg-blue-500 hover:bg-blue-600 rounded-lg font-semibold transistion-colors">
                    Open in Spotify
                </a>
            </div>
        </div >
    )
}