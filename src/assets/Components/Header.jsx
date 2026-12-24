import { Link } from "react-router-dom";

export default function Header() {
    return (
        <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-6 sm:px-8">
            <Link to="/" className="flex items-center gap-3 text-xl font-bold tracking-tight text-white sm:text-2xl">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-400/15 text-violet-300" aria-hidden="true">
                    ♪
                </span>
                Muzicly
            </Link>
            <span className="hidden text-sm text-slate-400 sm:block">A little music, a better day.</span>
        </header>
    );
}
