import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid-glow" />
      <p className="font-display text-7xl font-bold text-gradient">404</p>
      <h1 className="mt-4 font-display text-2xl font-semibold">
        This page took a wrong turn.
      </h1>
      <p className="mt-3 max-w-sm text-sm text-muted">
        The page you're looking for doesn't exist or has moved. Let's get you
        back on track.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex h-11 items-center justify-center rounded-full bg-aurora-gradient px-6 text-sm font-medium text-white shadow-glow transition-transform hover:-translate-y-0.5"
      >
        Back to home
      </Link>
    </main>
  );
}
