import { useNavigate } from "react-router-dom";

// The app's JavaScript components use untyped props without runtime validators.
// eslint-disable-next-line react/prop-types
export default function OneMusic({ song, route, index }) {
    const navigate = useNavigate();

    return (
        <button
            type="button"
            onClick={() => navigate(route)}
            className="group flex w-full items-center gap-4 rounded-2xl border border-white/10 bg-slate-900/60 p-4 text-left transition hover:border-violet-400/50 hover:bg-slate-800/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
            aria-label={`Play ${song}`}
        >
            <span className="w-7 text-center text-sm text-slate-500 group-hover:text-violet-300">{String(index).padStart(2, "0")}</span>
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-violet-400/10 text-lg text-violet-300" aria-hidden="true">♫</span>
            <span className="min-w-0 flex-1">
                <span className="block truncate font-semibold text-white">{song}</span>
                <span className="mt-1 block text-sm text-slate-400">Open track</span>
            </span>
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/5 text-white transition group-hover:bg-violet-500" aria-hidden="true">▶</span>
        </button>
    );
}
