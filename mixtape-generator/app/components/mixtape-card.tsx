"use client"

import { useRef } from "react";
import html2canvas from 'html2canvas';
import Image from "next/image";

interface MixtapeCardProps {
    title: string;
    artist: string;
    image: string;
    tracks: string[];
    externalUrl: string;
};

export default function MixtapeCard({ title, artist, image, tracks, externalUrl }: MixtapeCardProps) {

    const cardRef = useRef<HTMLDivElement>(null);

    const downloadCard = async () => {
        if (!cardRef.current) return;
        try {
            const canvas = await html2canvas(cardRef.current, {
                scale: 2,
                backgroundColor: null,
                allowTaint: true,
                useCORS: true,
                height: cardRef.current.scrollHeight,
                windowHeight: cardRef.current.scrollHeight,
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
        <div className="flex flex-col items-center gap-6 sm:gap-8">
            <div
                ref={cardRef}
                style={{
                    width: '100%',
                    maxWidth: '384px',
                    padding: '24px',
                    paddingBottom: '32px',
                    textAlign: 'center',
                    color: '#ffffff',
                    background: 'linear-gradient(to bottom right, #581c87 0%, #6b21a8 50%, #000000 100%)',
                    borderRadius: '8px',
                    border: '1px solid #6b21a8',
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                    display: 'flex',
                    flexDirection: 'column',
                }}
            >
                {image && (
                    <Image
                        src={image}
                        alt={title}
                        width={256}
                        height={256}
                        style={{
                            width: '80%',
                            maxWidth: '256px',
                            borderRadius: '8px',
                            marginBottom: '20px',
                            objectFit: 'cover',
                            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                            alignSelf: 'center',
                        }}
                    />
                )}

                <h2 style={{
                    fontSize: '24px',
                    fontWeight: 'bold',
                    marginBottom: '12px',
                    lineHeight: '1.3',
                }}>
                    {title}
                </h2>

                <p style={{
                    fontSize: '14px',
                    marginBottom: '20px',
                    color: '#d1d5db',
                }}>
                    {artist}
                </p>

                {tracks.length > 0 && (
                    <div style={{
                        textAlign: 'left',
                        fontSize: '12px',
                        color: '#9ca3af',
                        marginTop: '16px',
                    }}>
                        <p style={{
                            fontSize: '10px',
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em',
                            color: '#6b7280',
                            marginBottom: '8px',
                        }}>
                            Top Tracks
                        </p>
                        {tracks.map((track, idx) => (
                            <p key={idx} style={{
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap',
                                marginBottom: '6px',
                            }}>
                                {idx + 1} - {track}
                            </p>
                        ))}
                    </div>
                )}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full max-w-[384px]">
                <button
                    onClick={downloadCard}
                    className="flex-1 px-4 py-2 bg-green-500 hover:bg-green-600 rounded-lg font-semibold transition-colors"
                >
                    Download Card
                </button>
                <a
                    href={externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded-lg font-semibold transition-colors text-center"
                >
                    Open in Spotify
                </a>
            </div>
        </div >
    )
}