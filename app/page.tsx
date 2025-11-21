"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const [loadingMessage, setLoadingMessage] = useState("");

  const loadingMessages = [
    "Connecting to North Pole Satellite...",
    "uhh...",
    "Asking chatGPT...",
    "Checking the naughty list...",
    "Consulting with elves...",
    "Doing complex math...",
    "Googling it...",
    "Asking chatGPT again...",
    "Almost there...",
  ];

  const startCountdown = () => {
    setStatus("loading");
    let msgIndex = 0;
    setLoadingMessage(loadingMessages[0]);

    const interval = setInterval(() => {
      msgIndex++;
      if (msgIndex < loadingMessages.length) {
        setLoadingMessage(loadingMessages[msgIndex]);
      } else {
        clearInterval(interval);
        setStatus("done");
      }
    }, 800); // Change message every 800ms
  };

  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)] bg-red-900 text-white">
      <main className="flex flex-col gap-8 row-start-2 items-center text-center">
        <h1 className="text-4xl font-bold mb-8 drop-shadow-lg">
          🎄 Christmas Countdown 🎄
        </h1>

        <div className="min-h-[200px] flex flex-col items-center justify-center p-8 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20 shadow-xl w-full max-w-md">
          {status === "idle" && (
            <button
              onClick={startCountdown}
              className="bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-8 rounded-full text-xl transition-all transform hover:scale-105 shadow-lg border-2 border-green-400"
            >
              How long until Christmas?
            </button>
          )}

          {status === "loading" && (
            <div className="flex flex-col items-center gap-4">
              <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
              <p className="text-xl font-mono animate-pulse">{loadingMessage}</p>
            </div>
          )}

          {status === "done" && (
            <div className="animate-in fade-in zoom-in duration-500">
              <p className="text-3xl font-bold text-yellow-300 drop-shadow-md">
                Christmas is on December 25
              </p>
              <button 
                onClick={() => setStatus('idle')}
                className="mt-8 text-sm text-white/50 hover:text-white underline"
              >
                Check again?
              </button>
            </div>
          )}
        </div>
      </main>
      
      <footer className="row-start-3 flex gap-6 flex-wrap items-center justify-center text-white/60">
        <p>© {new Date().getFullYear()} North Pole Tech Dept.</p>
      </footer>
    </div>
  );
}
