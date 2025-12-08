import Image from "next/image";
import SpotifyInputForm from "./components/spotifyInputForm";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-10 font-sans dark:bg-gray-900">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-gray-900 sm:items-start">
        <SpotifyInputForm />
      </main>
    </div>
  );
}
