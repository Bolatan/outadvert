'use client';

import { useMemo, useState } from 'react';
import { BILLBOARDS, type Billboard } from '@/lib/billboards';
import { BillboardCard } from '@/components/site/billboard-card';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search } from 'lucide-react';

const TYPES = ['All types', ...Array.from(new Set(BILLBOARDS.map((b) => b.type)))];
const AREAS = ['All areas', ...Array.from(new Set(BILLBOARDS.map((b) => b.area)))];
const AVAILABILITY = ['All', 'Available now', 'Booked out'];

function formatNaira(n: number): string {
  return '₦' + n.toLocaleString('en-NG');
}

export function InventoryBrowser({ initialArea }: { initialArea?: string }) {
  const [query, setQuery] = useState('');
  const [type, setType] = useState('All types');
  const [area, setArea] = useState(
    initialArea && AREAS.includes(initialArea) ? initialArea : 'All areas'
  );
  const [availability, setAvailability] = useState('All');
  const [sort, setSort] = useState('traffic');

  const results = useMemo(() => {
    let list: Billboard[] = BILLBOARDS.filter((b) => {
      if (query) {
        const q = query.toLowerCase();
        const hay = `${b.name} ${b.location} ${b.area} ${b.type}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (type !== 'All types' && b.type !== type) return false;
      if (area !== 'All areas' && b.area !== area) return false;
      if (availability === 'Available now' && !b.available) return false;
      if (availability === 'Booked out' && b.available) return false;
      return true;
    });
    list = [...list].sort((a, b) =>
      sort === 'price-asc'
        ? a.monthlyRate - b.monthlyRate
        : sort === 'price-desc'
          ? b.monthlyRate - a.monthlyRate
          : parseFloat(b.traffic.replace(/[^0-9.]/g, '')) -
            parseFloat(a.traffic.replace(/[^0-9.]/g, ''))
    );
    return list;
  }, [query, type, area, availability, sort]);

  return (
    <div>
      <div className="rounded-xl border border-neutral-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <div className="relative sm:col-span-2 lg:col-span-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <Input
              placeholder="Search sites…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-9"
              aria-label="Search billboards"
            />
          </div>
          <Select value={type} onValueChange={setType}>
            <SelectTrigger aria-label="Filter by type">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-white">
              {TYPES.map((t) => (
                <SelectItem key={t} value={t}>
                  {t}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={area} onValueChange={setArea}>
            <SelectTrigger aria-label="Filter by area">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-white">
              {AREAS.map((a) => (
                <SelectItem key={a} value={a}>
                  {a}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={availability} onValueChange={setAvailability}>
            <SelectTrigger aria-label="Filter by availability">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-white">
              {AVAILABILITY.map((a) => (
                <SelectItem key={a} value={a}>
                  {a}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={sort} onValueChange={setSort}>
            <SelectTrigger aria-label="Sort results">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-white">
              <SelectItem value="traffic">Most traffic</SelectItem>
              <SelectItem value="price-asc">Price: low to high</SelectItem>
              <SelectItem value="price-desc">Price: high to low</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <p className="mt-6 text-sm text-neutral-500" aria-live="polite">
        Showing {results.length} of {BILLBOARDS.length} sites
      </p>

      {results.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-neutral-300 bg-neutral-50 p-12 text-center">
          <p className="text-lg font-semibold text-neutral-950">No sites match your filters</p>
          <p className="mt-2 text-sm text-neutral-500">
            Try clearing the search or choosing a wider area.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {results.map((b) => (
            <BillboardCard key={b.id} billboard={b} />
          ))}
        </div>
      )}
    </div>
  );
}
