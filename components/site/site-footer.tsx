import Link from "next/link"

// Mêmes liens et mêmes mentions que components/footer.tsx.
const links = [
  { label: "Accueil", href: "/" },
  { label: "Formations & Ressources", href: "/formations-ressources" },
  { label: "La solution", href: "/la-solution" },
  { label: "FAQ", href: "/faq" },
  { label: "Tarifs", href: "/tarifs" },
  { label: "Contact", href: "/contact" },
  { label: "Mentions légales", href: "/mentions-legales" },
]

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-navy pb-10 pt-20 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-emerald/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Logo + info légale */}
          <div className="md:col-span-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-learna-bleu.png" alt="LEARNA" className="h-20 w-auto mix-blend-lighten" />
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              Learna : Suisse romande
              <br />
              contact@learna.ch
            </p>
          </div>

          {/* Liens */}
          <nav className="md:col-span-4">
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3 md:grid-cols-1">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="rounded-sm text-sm text-white/75 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Tagline */}
          <div className="md:col-span-3">
            <span aria-hidden="true" className="mb-5 block h-px w-6 bg-emerald" />
            <p className="font-serif text-2xl font-normal italic leading-snug text-white">
              Ancrer les compétences sur le terrain
            </p>
          </div>
        </div>

        <div className="mt-16 border-t border-white/15 pt-8 text-xs tracking-wide text-white/60">
          © {new Date().getFullYear()} Learna. Tous droits réservés.
        </div>
      </div>
    </footer>
  )
}
