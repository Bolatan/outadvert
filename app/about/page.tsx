import Link from 'next/link';
import { ArrowRight, Target, ShieldCheck, Handshake } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const metadata = {
  title: 'About — Skyboard Media',
  description: 'A Lagos outdoor advertising company owning and operating premium billboard sites across the city.',
};

const VALUES = [
  {
    icon: Target,
    title: 'Site quality over volume',
    body: 'We would rather run 480 excellent faces than 2,000 mediocre ones. Every site earns its place on traffic, visibility and lighting.',
  },
  {
    icon: ShieldCheck,
    title: 'Permits done properly',
    body: 'Every face is fully LASAA-permitted and structurally certified. No campaign of yours gets pulled down mid-flight.',
  },
  {
    icon: Handshake,
    title: 'Straight dealing',
    body: 'Published rates, honest availability and reporting you can audit. If a site underperforms, we say so first.',
  },
];

const MILESTONES = [
  { year: '2012', event: 'Founded with a single 48-sheet on Ikorodu Road.' },
  { year: '2016', event: 'First gantry erected on the Lekki-Epe Expressway.' },
  { year: '2019', event: 'Digital LED division launched with screens in Ikeja and VI.' },
  { year: '2024', event: '480+ faces across 36 LGAs and a 60-person field team.' },
];

export default function AboutPage() {
  return (
    <>
      <section
        className="relative overflow-hidden bg-cover bg-center py-20 sm:py-24"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(10, 15, 30, 0.94), rgba(16, 26, 51, 0.72)), url('https://images.unsplash.com/photo-1699480114704-ac153307d2a0?auto=format&fit=crop&w=2000&q=80')",
        }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Built on Lagos roads since 2012
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-neutral-300">
              Skyboard Media started with one billboard on Ikorodu Road. Today
              we own and operate one of the largest independent outdoor
              portfolios in Nigeria — and we still climb every structure
              ourselves.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-neutral-950">What we stand for</h2>
              <div className="mt-8 space-y-8">
                {VALUES.map((v) => (
                  <div key={v.title} className="flex items-start gap-4">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-600">
                      <v.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-neutral-950">{v.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-neutral-600">{v.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-neutral-950">Milestones</h2>
              <ol className="mt-8 space-y-6 border-l-2 border-amber-200 pl-6">
                {MILESTONES.map((m) => (
                  <li key={m.year} className="relative">
                    <span className="absolute -left-[31px] top-1 h-3.5 w-3.5 rounded-full border-2 border-amber-400 bg-white" />
                    <p className="text-sm font-bold text-amber-600">{m.year}</p>
                    <p className="mt-1 text-sm leading-relaxed text-neutral-700">{m.event}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="mt-16 rounded-2xl border border-neutral-200 bg-neutral-50 p-8 text-center sm:p-12">
            <h2 className="text-2xl font-bold text-neutral-950 sm:text-3xl">
              Come see the sites in person
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-neutral-600">
              We run site tours every week for serious buyers. Book one and we
              will drive the route with you.
            </p>
            <Button asChild size="lg" className="mt-6 bg-neutral-950 text-white hover:bg-neutral-800">
              <Link href="/contact">
                Book a site tour <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
