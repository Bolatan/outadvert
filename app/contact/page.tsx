import { Suspense } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { InquiryForm } from '@/components/site/inquiry-form';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export const metadata = {
  title: 'Contact — Skyboard Media',
  description: 'Request availability and rates for billboard advertising in Lagos.',
};

const CONTACT_ROWS = [
  { icon: MapPin, label: 'Office', value: '22 Adeola Odeku Street, Victoria Island, Lagos' },
  { icon: Phone, label: 'Phone', value: '+234 801 234 5678' },
  { icon: Mail, label: 'Email', value: 'hello@skyboardmedia.ng' },
  { icon: Clock, label: 'Hours', value: 'Mon – Fri, 8:00 – 18:00 WAT' },
];

export default function ContactPage() {
  return (
    <section className="bg-neutral-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-extrabold tracking-tight text-neutral-950 sm:text-5xl">
            Let&rsquo;s get your campaign on the road
          </h1>
          <p className="mt-4 text-lg text-neutral-600">
            Share a few details and we will send a shortlist of available sites
            with rates within one business day.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-2xl">Request a quote</CardTitle>
              <CardDescription>
                Fields marked with an asterisk are required.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Suspense fallback={<p className="text-sm text-neutral-500">Loading form…</p>}>
                <InquiryForm />
              </Suspense>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card>
              <CardContent className="space-y-5 pt-6">
                {CONTACT_ROWS.map((row) => (
                  <div key={row.label} className="flex items-start gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-600">
                      <row.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-neutral-950">{row.label}</p>
                      <p className="mt-0.5 text-sm text-neutral-600">{row.value}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
            <div className="gradient-hero rounded-xl p-6 text-white">
              <p className="text-sm font-semibold uppercase tracking-wider text-amber-400">
                Fast track
              </p>
              <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                For urgent campaigns, call our bookings desk directly and we
                will confirm availability the same day.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
