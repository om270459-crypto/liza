"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

export default function BackgroundMusic() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    // Create audio instance only once
    const audio = new Audio(
      "/gifs/audio/the_mountain-inspirational-piano-romantic-375982.mp3",
    );
    audio.loop = true;
    audio.volume = 0.5;
    audioRef.current = audio;

    // Try to play automatically
    const playPromise = audio.play();

    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
        })
        .catch((error) => {
          console.log("Autoplay prevented by browser policy", error);
          setIsPlaying(false);
        });
    }

    // Add click listener to start audio if autoplay failed
    const handleRecovers = () => {
      if (audio.paused) {
        audio
          .play()
          .then(() => setIsPlaying(true))
          .catch((e) => console.error("Play failed:", e));
      }
      // Remove listeners once playing
      document.removeEventListener("click", handleRecovers);
      document.removeEventListener("keydown", handleRecovers);
    };

    document.addEventListener("click", handleRecovers);
    document.addEventListener("keydown", handleRecovers);

    return () => {
      document.removeEventListener("click", handleRecovers);
      document.removeEventListener("keydown", handleRecovers);
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch((e) => console.error(e));
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <button
      onClick={togglePlay}
      className="fixed bottom-4 right-4 z-50 p-3 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-rose-500 shadow-lg hover:bg-white/30 transition-all duration-300 group"
      aria-label={isPlaying ? "Mute background music" : "Play background music"}
    >
      {isPlaying ? (
        <Volume2 className="w-6 h-6 group-hover:scale-110 transition-transform" />
      ) : (
        <VolumeX className="w-6 h-6 group-hover:scale-110 transition-transform" />
      )}
    </button>
  );
}
