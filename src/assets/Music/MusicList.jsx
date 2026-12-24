import { Link } from "react-router-dom";
import Header from "../Components/Header";
import OneMusic from "../Components/OneMusic";

/* eslint react/prop-types: "off" */
function MusicList({ singer, image, songs }) {
    return (
        <div className="min-h-screen text-white">
            <Header />
            <main className="mx-auto max-w-5xl px-5 pb-16 sm:px-8">
                <Link to="/" className="inline-flex items-center gap-2 py-3 text-sm text-slate-400 transition hover:text-white">
                    <span aria-hidden="true">←</span> All artists
                </Link>
                <section className="mt-3 flex flex-col gap-6 rounded-3xl border border-white/10 bg-slate-900/70 p-5 sm:flex-row sm:items-center sm:p-8">
                    <img src={image} alt="" className="h-32 w-32 rounded-2xl object-cover shadow-xl sm:h-40 sm:w-40" />
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-300">Artist collection</p>
                        <h1 className="mt-2 text-3xl font-bold sm:text-5xl">{singer}</h1>
                        <p className="mt-3 text-slate-400">{songs.length} {songs.length === 1 ? "track" : "tracks"} to explore</p>
                    </div>
                </section>
                <section className="mt-10" aria-labelledby="tracks-heading">
                    <h2 id="tracks-heading" className="mb-4 text-xl font-semibold">Popular tracks</h2>
                    <div className="space-y-3">
                        {songs.map((song, index) => <OneMusic key={song.route} song={song.name} route={song.route} index={index + 1} />)}
                    </div>
                </section>
            </main>
        </div>
    );
}

export default MusicList;
