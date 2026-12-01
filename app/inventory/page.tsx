import { InventoryBrowser } from '@/components/site/inventory-browser';

export const metadata = {
  title: 'Billboard Inventory — Skyboard Media',
  description:
    'Browse available billboards, LED screens and murals across Lagos with rates and traffic estimates.',
};

export default function InventoryPage({
  searchParams,
}: {
  searchParams?: { area?: string };
}) {
  return (
    <section className="bg-neutral-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-extrabold tracking-tight text-neutral-950 sm:text-5xl">
            Billboard inventory
          </h1>
          <p className="mt-4 text-lg text-neutral-600">
            Every face below is either owned or exclusively managed by Skyboard
            Media. Rates are monthly, excluding production and permits.
          </p>
        </div>
        <div className="mt-10">
          <InventoryBrowser initialArea={searchParams?.area} />
        </div>
      </div>
    </section>
  );
}
