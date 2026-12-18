import Link from "next/link";
import { ArrowLeft, ShieldAlert } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 flex items-center justify-center px-6 py-24">
      <div className="max-w-lg w-full rounded-2xl border border-zinc-800 bg-zinc-900/80 p-8 text-center shadow-2xl">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-yellow-400/15 text-yellow-400 border border-yellow-400/30">
          <ShieldAlert className="h-7 w-7" aria-hidden="true" />
        </div>
        <p className="text-xs font-bold uppercase tracking-widest text-yellow-400">
          404 • Page Not Found
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white">
          Page Not Available
        </h1>
        <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
          The page you are looking for does not exist or has been moved. Return
          to the main Vape Shop Chennai catalog for 30–60 minute express delivery.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-yellow-400 px-5 py-3 text-sm font-bold text-zinc-950 transition hover:bg-yellow-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Homepage
        </Link>
      </div>
    </main>
  );
}
