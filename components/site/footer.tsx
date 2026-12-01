import Link from 'next/link';
import { Mountain, Mail, Phone, MapPin } from 'lucide-react';

const COLUMNS = [
  {
    title: 'Explore',
    links: [
      { href: '/inventory', label: 'Billboard inventory' },
      { href: '/services', label: 'Services' },
      { href: '/about', label: 'About us' },
      { href: '/contact', label: 'Contact' },
    ],
  },
  {
    title: 'Areas we cover',
    links: [
      { href: '/inventory?area=Victoria%20Island', label: 'Victoria Island' },
      { href: '/inventory?area=Lekki', label: 'Lekki' },
      { href: '/inventory?area=Ikeja', label: 'Ikeja' },
      { href: '/inventory?area=Apapa', label: 'Apapa' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-neutral-950 text-neutral-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-400 text-neutral-950">
                <Mountain className="h-5 w-5" strokeWidth={2.5} />
              </span>
              <span className="text-lg font-bold tracking-tight text-white">
                Skyboard<span className="text-amber-400">Media</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-400">
              Outdoor advertising company helping brands own the busiest roads,
              bridges and neighbourhoods across Lagos, Nigeria.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-sm text-neutral-400 transition-colors hover:text-amber-400">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t border-neutral-800 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-2 text-sm text-neutral-400 sm:flex-row sm:gap-6">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-amber-400" /> 22 Adeola Odeku Street, Victoria Island, Lagos
            </span>
            <span className="inline-flex items-center gap-2">
              <Phone className="h-4 w-4 text-amber-400" /> +234 801 234 5678
            </span>
            <span className="inline-flex items-center gap-2">
              <Mail className="h-4 w-4 text-amber-400" /> hello@skyboardmedia.ng
            </span>
          </div>
          <p className="text-xs text-neutral-500">
            &copy; {new Date().getFullYear()} Skyboard Media Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
