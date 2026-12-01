import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, MapPin, Ruler, Users } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { BILLBOARDS } from '@/lib/billboards';

function formatNaira(n: number): string {
  return '₦' + n.toLocaleString('en-NG');
}

export function generateStaticParams() {
  return BILLBOARDS.map((billboard) => ({ id: billboard.id }));
}

export default function InventoryDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const billboard = BILLBOARDS.find((item) => item.id === params.id);
  if (!billboard) notFound();

  return (
    <section className="bg-neutral-50 py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/inventory"
          className="inline-flex items-center gap-2 text-sm font-medium text-neutral-600 hover:text-neutral-950"
        >
          <ArrowLeft className="h-4 w-4" /> Back to inventory
        </Link>

        <article className="mt-6 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
          <div className="relative h-64 bg-neutral-900 sm:h-[28rem]">
            <Image
              src={billboard.image}
              alt={billboard.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/70 via-transparent to-transparent" />
            <div className="absolute inset-x-5 bottom-5 flex items-center justify-between sm:inset-x-8 sm:bottom-8">
              <Badge
                className={
                  billboard.available
                    ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-100'
                    : 'bg-red-100 text-red-700 hover:bg-red-100'
                }
              >
                {billboard.available ? 'Available' : 'Booked out'}
              </Badge>
              <span className="rounded-full bg-white/90 px-3 py-1 text-sm font-medium text-neutral-900">
                {billboard.type}
              </span>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl">
                  {billboard.name}
                </h1>
                <p className="mt-3 flex items-start gap-2 text-neutral-600">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
                  {billboard.location}
                </p>
              </div>
              <div className="shrink-0 sm:text-right">
                <p className="text-2xl font-bold text-neutral-950">
                  {formatNaira(billboard.monthlyRate)}
                </p>
                <p className="mt-1 text-sm text-neutral-500">per month, excluding production</p>
              </div>
            </div>

            <div className="mt-8 grid gap-4 border-y border-neutral-100 py-6 sm:grid-cols-3">
              <div className="flex items-center gap-3 text-neutral-700">
                <Ruler className="h-5 w-5 text-amber-500" />
                <div>
                  <p className="text-xs text-neutral-500">Dimensions</p>
                  <p className="font-medium">{billboard.dims}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-neutral-700">
                <Users className="h-5 w-5 text-amber-500" />
                <div>
                  <p className="text-xs text-neutral-500">Estimated traffic</p>
                  <p className="font-medium">{billboard.traffic}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-neutral-700">
                <MapPin className="h-5 w-5 text-amber-500" />
                <div>
                  <p className="text-xs text-neutral-500">Area</p>
                  <p className="font-medium">{billboard.area}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-neutral-600">
                Contact us for availability, campaign planning, and production details.
              </p>
              <Button asChild className="bg-neutral-950 text-white hover:bg-neutral-800">
                <Link href={`/contact?billboard=${billboard.id}`}>Enquire about this billboard</Link>
              </Button>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
