import { useMemo, useState } from "react";
import ArtistCard from "../Components/ArtistCard";
import Header from "../Components/Header";

const artists = [
    { name: "Arijit Singh", route: "/Arijit-Singh", image: "/Images/ArijitSingh1280821.jpg", songs: 5 },
    { name: "Atif Aslam", route: "/Atif Aslam", image: "/Images/Atif.jpg", songs: 2 },
    { name: "Jubin Nautiyal", route: "/Jubin Nautiyal", image: "/Images/JUBIN.jpg", songs: 2 },
    { name: "Udit Narayan", route: "/Udit Narayan", image: "/Images/udit.jpg", songs: 2 },
    { name: "Sukhwinder Singh", route: "/Sukhwinder Singh", image: "/Images/sukhwinder.jpg", songs: 1 },
];

export default function Home() {
    const [search, setSearch] = useState("");
    const visibleArtists = useMemo(
        () => artists.filter(({ name }) => name.toLowerCase().includes(search.trim().toLowerCase())),
        [search],
    );

    return (
        <div className="min-h-screen text-white">
            <Header />
            <main className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
                <section className="relative isolate overflow-hidden rounded-3xl border border-white/10 bg-slate-900/70 px-6 py-12 shadow-2xl shadow-black/20 sm:px-12 sm:py-16">
                    <div className="pointer-events-none absolute -right-24 -top-32 -z-10 h-80 w-80 rounded-full bg-violet-600/30 blur-3xl" />
                    <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-violet-300">Your sound, your moment</p>
                    <h1 className="max-w-2xl text-4xl font-bold leading-tight sm:text-6xl">
                        Find the song that feels like <span className="text-violet-300">you.</span>
                    </h1>
                    <p className="mt-4 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
                        Explore a hand-picked collection of voices and timeless favourites.
                    </p>
                    <div className="mt-8 flex max-w-xl items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 focus-within:border-violet-400">
                        <span className="text-xl text-slate-400" aria-hidden="true">⌕</span>
                        <label htmlFor="artist-search" className="sr-only">Search artists</label>
                        <input
                            id="artist-search"
                            type="search"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Search artists..."
                            aria-label="Search artists"
                            className="min-w-0 flex-1 bg-transparent text-white outline-none placeholder:text-slate-500"
                        />
                        {search && (
                            <button
                                type="button"
                                onClick={() => setSearch("")}
                                className="text-sm text-violet-300 hover:text-white"
                            >
                                Clear
                            </button>
                        )}
                    </div>
                </section>

                <section className="mt-12" aria-labelledby="artists-heading">
                    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
                        <div>
                            <p className="text-sm font-medium text-violet-300">Made for your next listen</p>
                            <h2 id="artists-heading" className="mt-1 text-2xl font-bold sm:text-3xl">Explore artists</h2>
                        </div>
                        <p className="text-sm text-slate-400">{visibleArtists.length} {visibleArtists.length === 1 ? "artist" : "artists"}</p>
                    </div>
                    {visibleArtists.length ? (
                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-5">
                            {visibleArtists.map((artist) => <ArtistCard key={artist.route} {...artist} />)}
                        </div>
                    ) : (
                        <div className="rounded-2xl border border-dashed border-white/15 px-6 py-12 text-center text-slate-400">
                            No artists match “{search}”. Try another name.
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
}
