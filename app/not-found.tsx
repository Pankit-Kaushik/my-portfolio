import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <h1 className="font-display text-6xl font-bold gradient-text">404</h1>
      <p className="mt-4 text-lg">Page not found</p>
      <Link
        href="/"
        className="mt-8 rounded-xl bg-accent-primary px-6 py-3 font-semibold text-white"
      >
        Back home
      </Link>
    </main>
  );
}
