import Image from "next/image";
import SpotifyInputForm from "./components/spotifyInputForm";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-10 font-sans dark:bg-gray-900">
      <main className="flex-1 flex w-full flex-col items-center justify-center py-32 px-16 bg-white dark:bg-gray-900">
        <SpotifyInputForm />
      </main>

      <footer className="w-full bg-gray-100 dark:bg-gray-800 border-t border-gray-300 dark:border-gray-700 py-8 px-6">
        <div className="max-w-3xl mx-auto text-center text-sm text-gray-600 dark:text-gray-400">
          <p className="mb-3">
            <span className="text-purple-600 dark:text-purple-400"></span> By{" "}
            <span className="font-semibold text-gray-800 dark:text-gray-200">
              <a href="https://github.com/abhinavsingh1311" target="_blank" rel="noopener noreferrer">Abhinav</a>
            </span>
          </p>
          <p>
            Uses {""}
            <a
              href="https://developer.spotify.com/documentation/web-api"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300 font-semibold transition-colors"
            >
              Spotify Web API
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
