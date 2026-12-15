import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <h1 className="font-display text-4xl sm:text-6xl">Diese Seite gibt es nicht</h1>
      <p className="mt-4 text-lg">Preise, Termine und Öffnungszeiten stehen auf der Startseite.</p>
      <Link href="/" className="button mt-8 bg-pole-red text-white hover:bg-pole-red-deep">
        Zur Startseite
      </Link>
    </div>
  );
}
