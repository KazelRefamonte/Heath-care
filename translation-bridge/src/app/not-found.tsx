import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-bridge-radial px-4 py-16 text-slate-900">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 rounded-3xl border border-white/50 bg-white/80 p-8 shadow-xl backdrop-blur">
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Translation Bridge</p>
        <div className="space-y-3">
          <h1 className="text-3xl font-semibold text-slate-900">We cannot find that page</h1>
          <p className="text-sm text-slate-600">
            You reached a missing route. If you were in the middle of a session, return to the
            console and continue the conversation.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
          <Link
            href="/"
            className="rounded-full bg-slate-900 px-5 py-2 text-center text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Return to Home
          </Link>
          <div className="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-xs text-slate-600">
            Tip: Check the URL and try again.
          </div>
        </div>
      </div>
    </div>
  );
}
