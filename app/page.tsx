import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  PanelTop,
  Lightbulb,
  MonitorSmartphone,
  PaintBucket,
  Search,
  Wrench,
  TrendingUp,
  MapPin,
  Quote,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BILLBOARDS } from '@/lib/billboards';
import { BillboardCard } from '@/components/site/billboard-card';

const STATS = [
  { value: '480+', label: 'Advertising faces' },
  { value: '12M+', label: 'Weekly impressions' },
  { value: '36', label: 'Lagos LGAs covered' },
  { value: '14 yrs', label: 'On Nigerian roads' },
];

const SERVICES = [
  {
    icon: PanelTop,
    title: 'Billboard Advertising',
    body: '48-sheets, 96-sheets, gantries and unipoles on the busiest corridors — Lekki-Epe, Third Mainland Bridge, Ikorodu Road and more.',
  },
  {
    icon: MonitorSmartphone,
    title: 'Digital LED Screens',
    body: 'High-brightness LED screens that rotate multiple creatives a day, with real-time proof-of-play reporting.',
  },
  {
    icon: PaintBucket,
    title: 'Wall Murals & Spectaculars',
    body: 'Large-format painted and vinyl murals that turn entire building walls into landmark brand moments.',
  },
  {
    icon: Lightbulb,
    title: 'Street Furniture',
    body: 'Bus shelters, lamp poles and lightboxes that keep your brand at eye level in high-footfall neighbourhoods.',
  },
  {
    icon: Search,
    title: 'Site Selection & Audits',
    body: 'Traffic-count research and visibility audits so your budget lands on the site with the right audience.',
  },
  {
    icon: Wrench,
    title: 'Production & Maintenance',
    body: 'In-house printing, installation, lighting and round-the-clock maintenance across all our faces.',
  },
];

const TESTIMONIALS = [
  {
    quote:
      'Skyboard placed our launch campaign on three gantries along the Lekki-Epe corridor. Footfall to our store doubled within the first quarter.',
    name: 'Adaeze Okafor',
    role: 'Marketing Director, Zeph Drinks',
  },
  {
    quote:
      'The proof-of-play reports from their LED screens are the most transparent we have seen from any outdoor vendor in Nigeria.',
    name: 'Tunde Bakare',
    role: 'Media Buyer, Lagos',
  },
  {
    quote:
      'From permits to installation, they handled everything. Our mural on Ahmadu Bello Way became the backdrop for half our press photos.',
    name: 'Ngozi Eze',
    role: 'Brand Manager, Kudi Pay',
  },
];

export default function HomePage() {
  const featured = BILLBOARDS.filter((b) => b.available).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="gradient-hero relative overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1760180139823-527522243bae?auto=format&fit=crop&w=2000&q=80"
          alt="Illuminated billboards and light trails on a busy city street at night"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/80 to-neutral-950/20" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-36">
          <div className="max-w-2xl">
            <span className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300">
              <MapPin className="h-3.5 w-3.5" /> Lagos, Nigeria
            </span>
            <h1 className="animate-fade-up-delay-1 mt-6 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Your brand. The biggest canvas in Lagos.
            </h1>
            <p className="animate-fade-up-delay-2 mt-6 text-lg leading-relaxed text-neutral-300">
              Premium billboards, digital LED screens and street furniture across
              Victoria Island, Lekki, Ikeja and beyond. We put your message where
              12 million eyes already are — on the road.
            </p>
            <div className="animate-fade-up-delay-3 mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="gradient-cta text-neutral-950 hover:brightness-105">
                <Link href="/contact">
                  Get a free quote <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-neutral-600 bg-transparent text-white hover:bg-white/10 hover:text-white"
              >
                <Link href="/inventory">Browse billboards</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-neutral-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl font-extrabold tracking-tight text-neutral-950 sm:text-4xl">
                {s.value}
              </p>
              <p className="mt-1 text-sm text-neutral-500">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="bg-neutral-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl">
              Everything your campaign needs, on the ground
            </h2>
            <p className="mt-4 text-lg text-neutral-600">
              From a single 48-sheet to a city-wide takeover, we plan, build and
              maintain every face ourselves.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <div key={s.title} className="card-hover rounded-xl border border-neutral-200 bg-white p-6">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-amber-100 text-amber-600">
                  <s.icon className="h-5.5 w-5.5" />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-neutral-950">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured billboards */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <h2 className="text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl">
                Available right now
              </h2>
              <p className="mt-4 text-lg text-neutral-600">
                A snapshot of prime faces currently open for booking.
              </p>
            </div>
            <Link
              href="/inventory"
              className="inline-flex items-center gap-1 text-sm font-semibold text-amber-600 hover:text-amber-700"
            >
              View all billboards <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featured.map((b) => (
              <BillboardCard key={b.id} billboard={b} />
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="bg-neutral-950 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Why brands choose Skyboard
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-neutral-400">
                We are not brokers. We own, light and maintain the majority of
                our faces — which means better rates, faster turnarounds and
                someone accountable at 2am when a bulb goes out.
              </p>
              <ul className="mt-8 space-y-4">
                {[
                  'Direct ownership of 70% of listed sites — no middlemen',
                  'LASAA-compliant permits handled end to end',
                  'Monthly photographic proof-of-posting for every campaign',
                  'Flexible short-term and seasonal booking windows',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3 text-neutral-300">
                    <TrendingUp className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                    <span className="text-sm leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="gradient-hero rounded-2xl p-8 sm:p-10">
              <p className="text-5xl font-extrabold text-amber-400">97%</p>
              <p className="mt-2 text-lg font-medium text-white">
                campaign renewal rate
              </p>
              <p className="mt-4 text-sm leading-relaxed text-neutral-400">
                Nearly every brand that runs a campaign with us books again
                within the year.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl">
            Trusted by brands on the move
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <figure key={t.name} className="card-hover rounded-xl border border-neutral-200 bg-neutral-50 p-6">
                <Quote className="h-6 w-6 text-amber-500" />
                <blockquote className="mt-4 text-sm leading-relaxed text-neutral-700">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5">
                  <p className="text-sm font-semibold text-neutral-950">{t.name}</p>
                  <p className="text-xs text-neutral-500">{t.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="gradient-cta py-16 sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl">
            Ready to own the road?
          </h2>
          <p className="max-w-xl text-lg text-neutral-800">
            Tell us your budget and target audience. We will send a shortlist of
            available sites within 24 hours.
          </p>
          <Button asChild size="lg" className="bg-neutral-950 text-white hover:bg-neutral-800">
            <Link href="/contact">
              Request availability <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
