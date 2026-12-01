import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Ruler, Users, ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { Billboard } from '@/lib/billboards';

function formatNaira(n: number): string {
  return '₦' + n.toLocaleString('en-NG');
}

export function BillboardCard({ billboard }: { billboard: Billboard }) {
  return (
    <Link
      href={`/inventory/${billboard.id}`}
      className="group card-hover flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
      aria-label={`View details for ${billboard.name}`}
    >
      <div className="relative h-44 overflow-hidden bg-neutral-900">
        <Image
          src={billboard.image}
          alt={billboard.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/75 via-neutral-950/10 to-transparent" />
        <div className="absolute inset-x-4 bottom-4 flex items-center justify-between">
          <Badge
            className={
              billboard.available
                ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-100'
                : 'bg-red-100 text-red-700 hover:bg-red-100'
            }
          >
            {billboard.available ? 'Available' : 'Booked out'}
          </Badge>
          <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-neutral-200 backdrop-blur">
            {billboard.type}
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-base font-semibold leading-snug text-neutral-950">
          {billboard.name}
        </h3>
        <div className="mt-3 space-y-1.5 text-sm text-neutral-600">
          <p className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
            {billboard.location}
          </p>
          <p className="flex items-center gap-2">
            <Ruler className="h-4 w-4 shrink-0 text-amber-500" />
            {billboard.dims}
          </p>
          <p className="flex items-center gap-2">
            <Users className="h-4 w-4 shrink-0 text-amber-500" />
            {billboard.traffic}
          </p>
        </div>
        <div className="mt-5 flex items-center justify-between border-t border-neutral-100 pt-4">
          <div>
            <p className="text-lg font-bold text-neutral-950">
              {formatNaira(billboard.monthlyRate)}
            </p>
            <p className="text-xs text-neutral-500">per month, excluding production</p>
          </div>
          <span className="inline-flex h-9 items-center rounded-md border border-neutral-300 px-3 text-sm font-medium text-neutral-900">
            View details <ArrowRight className="ml-1 h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
