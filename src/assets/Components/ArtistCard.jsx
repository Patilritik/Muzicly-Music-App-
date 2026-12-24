import { useNavigate } from "react-router-dom";

// The app's JavaScript components use untyped props without runtime validators.
// eslint-disable-next-line react/prop-types
export default function ArtistCard({ name, route, image, songs }) {
    const navigate = useNavigate();

    return (
        <button
            type="button"
            onClick={() => navigate(route)}
            className="group overflow-hidden rounded-2xl border border-white/10 bg-slate-900/70 text-left transition hover:-translate-y-1 hover:border-violet-400/60 hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-300"
            aria-label={`Browse ${name}, ${songs} ${songs === 1 ? "song" : "songs"}`}
        >
            <div className="aspect-square overflow-hidden bg-slate-800">
                <img
                    src={image}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
            </div>
            <div className="p-3 sm:p-4">
                <h3 className="truncate font-semibold text-white">{name}</h3>
                <p className="mt-1 text-sm text-slate-400">{songs} {songs === 1 ? "song" : "songs"}</p>
            </div>
        </button>
    );
}
