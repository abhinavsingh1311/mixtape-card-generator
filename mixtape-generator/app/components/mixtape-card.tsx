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

    const downloadCard = async () => {
        if (!cardRef.current) return;
        try {
            const canvas = await html2canvas(cardRef.current, {
                scale: 2,
                backgroundColor: null,
                allowTaint: true,
                useCORS: true,
            });
            const link = document.createElement('a');
            link.href = canvas.toDataURL('image/png');
            link.download = `${title.replace(/\s+/g, '-')}-mixtape.png`;
            link.click();
        }
        catch (ex) {
            console.error('Failed to download: ', ex);
        }
    };

    return (
        <div className="flex flex-col items-center gap-8">
            <div
                ref={cardRef}
                style={{
                    width: '384px',
                    padding: '32px',
                    textAlign: 'center',
                    color: '#ffffff',
                    background: 'linear-gradient(to bottom right, #581c87 0%, #6b21a8 50%, #000000 100%)',
                    borderRadius: '8px',
                    border: '1px solid #6b21a8',
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                }}
            >
                {image && (
                    <img
                        src={image}
                        alt={title}
                        style={{
                            width: '256px',
                            height: '256px',
                            borderRadius: '8px',
                            marginBottom: '24px',
                            objectFit: 'cover',
                            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                        }}
                    />
                )}

                <h2 style={{
                    fontSize: '30px',
                    fontWeight: 'bold',
                    marginBottom: '8px',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                }}>
                    {title}
                </h2>

                <p style={{
                    fontSize: '18px',
                    marginBottom: '16px',
                    color: '#d1d5db',
                }}>
                    {artist}
                </p>

                {tracks.length > 0 && (
                    <div style={{
                        textAlign: 'left',
                        fontSize: '14px',
                        color: '#9ca3af',
                    }}>
                        <p style={{
                            fontSize: '12px',
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em',
                            color: '#6b7280',
                            marginBottom: '12px',
                        }}>
                            Top Tracks
                        </p>
                        {tracks.map((track, idx) => (
                            <p key={idx} style={{
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap',
                            }}>
                                {idx + 1} - {track}
                            </p>
                        ))}
                    </div>
                )}
            </div>

            <div className="flex gap-4">
                <button
                    onClick={downloadCard}
                    className="px-6 py-2 bg-green-500 hover:bg-green-600 rounded-lg font-semibold transition-colors"
                >
                    Download Card
                </button>
                <a
                    href={externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-8 py-3 bg-blue-500 hover:bg-blue-600 rounded-lg font-semibold transition-colors"
                >
                    Open in Spotify
                </a>
            </div>
        </div>
    )
}