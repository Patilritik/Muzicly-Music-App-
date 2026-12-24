import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../Components/Header";

const formatTime = (seconds) => {
    if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
    const minutes = Math.floor(seconds / 60);
    const remainder = Math.floor(seconds % 60);
    return `${minutes}:${String(remainder).padStart(2, "0")}`;
};

// The app's JavaScript components use untyped props without runtime validators.
// eslint-disable-next-line react/prop-types
function PlayMusicInterface({ Imgsrc, name, singer, audio }) {
    const audioRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [playbackError, setPlaybackError] = useState("");

    const togglePlayback = async () => {
        const player = audioRef.current;
        if (!player) return;

        if (player.paused) {
            setPlaybackError("");
            try {
                await player.play();
            } catch {
                setPlaybackError("This track could not be played. Please try again.");
                setIsPlaying(false);
            }
        } else {
            player.pause();
        }
    };

    const restartTrack = () => {
        const player = audioRef.current;
        if (!player) return;
        player.currentTime = 0;
        setCurrentTime(0);
        if (player.paused) void togglePlayback();
    };

    const toggleMute = () => {
        const player = audioRef.current;
        if (!player) return;
        player.muted = !player.muted;
        setIsMuted(player.muted);
    };

    return (
        <div className="min-h-screen text-white">
            <Header />
            <main className="mx-auto max-w-5xl px-5 pb-16 sm:px-8">
                <Link to="/" className="inline-flex items-center gap-2 py-3 text-sm text-slate-400 transition hover:text-white">
                    <span aria-hidden="true">←</span> Back to artists
                </Link>
                <section className="mt-3 overflow-hidden rounded-3xl border border-white/10 bg-slate-900/70 shadow-2xl shadow-black/30">
                    <div className="grid md:grid-cols-[minmax(0,1fr)_minmax(280px,0.9fr)]">
                        <div className="relative min-h-72 bg-slate-800 md:min-h-[440px]">
                            <img src={Imgsrc} alt={`${name} artwork`} className="absolute inset-0 h-full w-full object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent md:bg-gradient-to-r" />
                            <div className="absolute bottom-6 left-6 right-6 md:hidden">
                                <p className="text-sm font-medium text-violet-200">{singer}</p>
                                <h1 className="mt-1 text-3xl font-bold">{name}</h1>
                            </div>
                        </div>
                        <div className="flex flex-col justify-center p-6 sm:p-10">
                            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-300">Now playing</p>
                            <div className="mt-3 hidden md:block">
                                <h1 className="text-3xl font-bold lg:text-4xl">{name}</h1>
                                <p className="mt-2 text-slate-400">{singer}</p>
                            </div>
                            <audio
                                ref={audioRef}
                                src={audio}
                                preload="metadata"
                                onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
                                onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
                                onPlay={() => setIsPlaying(true)}
                                onPause={() => setIsPlaying(false)}
                                onEnded={() => setIsPlaying(false)}
                                onError={() => {
                                    setIsPlaying(false);
                                    setPlaybackError("Audio is unavailable right now.");
                                }}
                                aria-label={`${name} by ${singer}`}
                                className="sr-only"
                            />
                            <div className="mt-8">
                                <label htmlFor="track-progress" className="sr-only">Track progress</label>
                                <input
                                    id="track-progress"
                                    type="range"
                                    min="0"
                                    max={duration || 0}
                                    step="0.1"
                                    value={Math.min(currentTime, duration || 0)}
                                    disabled={!duration}
                                    onChange={(event) => {
                                        const nextTime = Number(event.target.value);
                                        if (audioRef.current) audioRef.current.currentTime = nextTime;
                                        setCurrentTime(nextTime);
                                    }}
                                    className="w-full accent-violet-400 disabled:opacity-40"
                                />
                                <div className="mt-2 flex justify-between text-xs tabular-nums text-slate-400">
                                    <span>{formatTime(currentTime)}</span>
                                    <span>{formatTime(duration)}</span>
                                </div>
                            </div>
                            <div className="mt-6 flex items-center justify-center gap-7">
                                <button
                                    type="button"
                                    onClick={restartTrack}
                                    className="grid h-11 w-11 place-items-center rounded-full text-slate-300 transition hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-300"
                                    aria-label="Restart track"
                                >
                                    ↺
                                </button>
                                <button
                                    type="button"
                                    onClick={togglePlayback}
                                    className="grid h-16 w-16 place-items-center rounded-full bg-violet-400 text-2xl text-slate-950 shadow-lg shadow-violet-500/20 transition hover:scale-105 hover:bg-violet-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                                    aria-label={isPlaying ? "Pause track" : "Play track"}
                                >
                                    {isPlaying ? "Ⅱ" : "▶"}
                                </button>
                                <button
                                    type="button"
                                    onClick={toggleMute}
                                    className="grid h-11 w-11 place-items-center rounded-full text-slate-300 transition hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-300"
                                    aria-label={isMuted ? "Unmute track" : "Mute track"}
                                    aria-pressed={isMuted}
                                >
                                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M11 5 6 9H3v6h3l5 4V5Z" />
                                        {isMuted
                                            ? <path d="m16 9 5 6m0-6-5 6" />
                                            : <><path d="M15.5 8.5a5 5 0 0 1 0 7" /><path d="M19 5a10 10 0 0 1 0 14" /></>}
                                    </svg>
                                </button>
                            </div>
                            {playbackError && <p role="alert" className="mt-5 text-center text-sm text-rose-300">{playbackError}</p>}
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}

export default PlayMusicInterface;
