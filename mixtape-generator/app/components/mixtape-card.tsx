import { link } from "fs";
import { useHtmlContext } from "next/dist/shared/lib/html-context.shared-runtime";
import { useRef } from "react";

interface MixtapeCardProps {
    title: string;
    artist: string;
    image: string;
    tracks?: string[];
};

export default function MixtapeCard({ title, artist, image, tracks }: MixtapeCardProps) {

    const cardRef = useRef<HTMLDivElement>(null);

    //fnction to download card
    const downloadCard = async () => {
        if (!cardRef.current) return;
        //const canvas = ;
        const link = document.createElement('a');
        // link.href = canvas.toDataURL('images/png');
        link.download = `${title}-mixtape.png`;
        link.click();
    }
    //html compoents
    return (
        <div>
            <div
                ref={cardRef}
                className=""
            >
                <img src={image} alt={title}
                    className="" />
                <h2 className="">{title}</h2>
                <p className="text-lg">{artist}</p>

                {tracks && tracks.length > 0 && (
                    <div className="track-left">
                        {tracks.slice(0, 5).map((track, idx) => (
                            <p key={idx}>{track}</p>
                        ))}
                    </div>
                )}
            </div>

            {/*action button*/}

            <div className="flex">
                <button
                    onClick={downloadCard}
                    className="px-6">
                    Download Card
                </button>
                <button
                    onClick={() => navigator.share({
                        title: `${title} Mixtape`, url:
                            window.location.href
                    })}
                    className="px-6">
                    Share
                </button>
            </div>
        </div >
    )
}