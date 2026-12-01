import Link from 'next/link';
import { ArrowRight, PanelTop, MonitorSmartphone, PaintBucket, Lightbulb, Search, Wrench, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const metadata = {
  title: 'Services — Skyboard Media',
  description: 'Billboards, digital LED, murals, street furniture, production and maintenance across Lagos.',
};

const SERVICES = [
  {
    icon: PanelTop,
    name: 'Billboard Advertising',
    tagline: '48-sheets, 96-sheets, gantries and unipoles',
    body: 'Our core portfolio sits on the corridors Lagos cannot avoid: the Lekki-Epe Expressway, Third Mainland Bridge, Ikorodu Road and the Apapa-Oshodi route. Every site is lit, permitted and monitored.',
    includes: ['Static and flex faces', 'LASAA permits handled', 'Monthly proof-of-posting', 'Flexible booking windows'],
  },
  {
    icon: MonitorSmartphone,
    name: 'Digital LED Screens',
    tagline: 'Rotating creatives, real-time reporting',
    body: 'High-brightness LED screens in commercial hubs let you schedule multiple creatives a day, react to trends same-day and download play logs whenever you want them.',
    includes: ['Daypart scheduling', 'Proof-of-play reports', 'Remote content changes', 'Weather-triggered creative'],
  },
  {
    icon: PaintBucket,
    name: 'Wall Murals & Spectaculars',
    tagline: 'Landmark-scale brand moments',
    body: 'Hand-painted and vinyl murals up to 40 metres wide on high-visibility walls. These are the sites press photographers and influencers end up shooting for free.',
    includes: ['In-house printing and painting', 'Structural surveys included', '3–12 month tenancies', 'Removal and reinstatement'],
  },
  {
    icon: Lightbulb,
    name: 'Street Furniture',
    tagline: 'At eye level, where people walk',
    body: 'Bus shelters, lamp-pole banners and backlit lightboxes across Ikeja, Yaba and Surulere keep your brand in front of pedestrians and slow-moving traffic all day.',
    includes: ['Backlit panels', 'Retail catchment targeting', 'Short-term festival rates', 'Maintenance included'],
  },
  {
    icon: Search,
    name: 'Site Selection & Audits',
    tagline: 'Data before spend',
    body: 'We run traffic counts, visibility audits and audience profiling before recommending a single site, and we will happily tell you when a cheaper site serves you better.',
    includes: ['Traffic-count research', 'Visibility scoring', 'Audience profiling', 'Competitor mapping'],
  },
  {
    icon: Wrench,
    name: 'Production & Maintenance',
    tagline: 'We build and we fix',
    body: 'An in-house production yard prints and mounts every creative. Field crews clean, re-light and repair our faces on scheduled cycles — and on emergency call-out.',
    includes: ['Large-format printing', 'Installation crews', 'Night-lighting checks', '24/7 emergency response'],
  },
];

export default function ServicesPage() {
  return (
    <>
      <section
        className="relative overflow-hidden bg-cover bg-center py-20 sm:py-24"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(10, 15, 30, 0.94), rgba(16, 26, 51, 0.72)), url('https://images.unsplash.com/photo-1760180139823-527522243bae?auto=format&fit=crop&w=2000&q=80')",
        }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">Our services</h1>
            <p className="mt-4 text-lg leading-relaxed text-neutral-300">
              Six capabilities, one accountable team. We plan, permit, build,
              light and maintain every campaign ourselves.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-neutral-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {SERVICES.map((s) => (
              <div key={s.name} className="card-hover rounded-xl border border-neutral-200 bg-white p-7">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-amber-100 text-amber-600">
                  <s.icon className="h-6 w-6" />
                </span>
                <h2 className="mt-4 text-xl font-semibold text-neutral-950">{s.name}</h2>
                <p className="text-sm font-medium text-amber-600">{s.tagline}</p>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600">{s.body}</p>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {s.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-neutral-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-2xl bg-neutral-950 p-8 text-center sm:p-12">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Not sure which service fits?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-neutral-400">
              Send us your brief and budget. We will come back with a plan —
              even if it points you somewhere cheaper.
            </p>
            <Button asChild size="lg" className="mt-6 gradient-cta text-neutral-950 hover:brightness-105">
              <Link href="/contact">
                Talk to our team <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
