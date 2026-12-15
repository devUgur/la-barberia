import Link from "next/link";

import { shop } from "@/src/content/shop";

/** Always visible: this is a portfolio demo, not the shop's site. */
export function DemoBanner() {
  return (
    <p className="bg-ink px-4 py-2 text-center text-sm text-white">
      {shop.demo.notice}. Neu aufgebaut von{" "}
      <a className="underline underline-offset-2" href={shop.demo.authorUrl}>
        {shop.demo.author}
      </a>
      .
    </p>
  );
}

export function Header() {
  return (
    <header className="bg-bottle text-white">
      <div className="mx-auto flex min-h-18 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="font-display text-2xl sm:text-3xl" aria-label={`${shop.name}, Startseite`}>
          {shop.name}
        </Link>
        <nav aria-label="Hauptnavigation" className="-mr-3 flex items-center font-medium">
          <Link className="nav-link" href="/#termin">
            Termin
          </Link>
          <Link className="nav-link" href="/#zeiten">
            Zeiten
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-bottle text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-x-10 gap-y-6 px-5 py-12 sm:px-8">
        <div>
          <p className="font-display text-3xl">{shop.name}</p>
          <p className="mt-1 text-foam">{shop.kind}</p>
        </div>
        <nav aria-label="Rechtliches" className="-mx-3 flex">
          <Link className="nav-link" href="/impressum/">
            Impressum
          </Link>
          <Link className="nav-link" href="/datenschutz/">
            Datenschutz
          </Link>
        </nav>
      </div>
    </footer>
  );
}
