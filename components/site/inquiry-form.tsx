'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { BILLBOARDS } from '@/lib/billboards';
import { CheckCircle2, Loader2 } from 'lucide-react';

const GOALS = ['Brand awareness', 'Product launch', 'Event promotion', 'Retail footfall', 'Other'];
const BUDGETS = ['Under ₦2M', '₦2M – ₦5M', '₦5M – ₦10M', '₦10M+', 'Not sure yet'];

export function InquiryForm() {
  const searchParams = useSearchParams();
  const preselected = searchParams.get('billboard') || '';

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    billboardId: preselected,
    campaignGoal: '',
    budget: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [error, setError] = useState('');

  useEffect(() => {
    setForm((f) => ({ ...f, billboardId: preselected }));
  }, [preselected]);

  function update(key: keyof typeof form, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('sending');
    setError('');
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || 'Something went wrong. Please try again.');
        setStatus('error');
        return;
      }
      setStatus('sent');
    } catch {
      setError('Network error. Please check your connection and try again.');
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
        <h2 className="mt-4 text-xl font-semibold text-emerald-900">Message received</h2>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-emerald-800">
          Thank you, {form.name.split(' ')[0] || 'there'}. Our team will reply
          within one business day with available sites and rates.
        </p>
        <Button
          variant="outline"
          className="mt-6 border-emerald-300 text-emerald-800 hover:bg-emerald-100"
          onClick={() => {
            setForm({
              name: '',
              email: '',
              phone: '',
              company: '',
              billboardId: '',
              campaignGoal: '',
              budget: '',
              message: '',
            });
            setStatus('idle');
          }}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">
            Full name <span className="text-red-500">*</span>
          </Label>
          <Input
            id="name"
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            required
            maxLength={120}
            placeholder="Adaeze Okafor"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">
            Email <span className="text-red-500">*</span>
          </Label>
          <Input
            id="email"
            type="email"
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
            required
            maxLength={160}
            placeholder="you@company.com"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone</Label>
          <Input
            id="phone"
            type="tel"
            value={form.phone}
            onChange={(e) => update('phone', e.target.value)}
            maxLength={40}
            placeholder="+234 800 000 0000"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="company">Company</Label>
          <Input
            id="company"
            value={form.company}
            onChange={(e) => update('company', e.target.value)}
            maxLength={160}
            placeholder="Your brand"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label>Billboard of interest</Label>
          <Select value={form.billboardId || 'none'} onValueChange={(v) => update('billboardId', v === 'none' ? '' : v)}>
            <SelectTrigger aria-label="Billboard of interest">
              <SelectValue placeholder="Select a site" />
            </SelectTrigger>
            <SelectContent className="bg-white">
              <SelectItem value="none">Not sure yet</SelectItem>
              {BILLBOARDS.map((b) => (
                <SelectItem key={b.id} value={b.id}>
                  {b.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>Campaign goal</Label>
          <Select value={form.campaignGoal || 'none'} onValueChange={(v) => update('campaignGoal', v === 'none' ? '' : v)}>
            <SelectTrigger aria-label="Campaign goal">
              <SelectValue placeholder="Select a goal" />
            </SelectTrigger>
            <SelectContent className="bg-white">
              <SelectItem value="none">Select a goal</SelectItem>
              {GOALS.map((g) => (
                <SelectItem key={g} value={g}>
                  {g}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label>Monthly budget</Label>
        <Select value={form.budget || 'none'} onValueChange={(v) => update('budget', v === 'none' ? '' : v)}>
          <SelectTrigger aria-label="Monthly budget">
            <SelectValue placeholder="Select a budget" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="none">Select a budget</SelectItem>
            {BUDGETS.map((b) => (
              <SelectItem key={b} value={b}>
                {b}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">
          Your message <span className="text-red-500">*</span>
        </Label>
        <Textarea
          id="message"
          value={form.message}
          onChange={(e) => update('message', e.target.value)}
          required
          rows={5}
          maxLength={3000}
          placeholder="Tell us about your campaign, timeline and target audience…"
        />
      </div>

      {status === 'error' && error && (
        <p className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
          {error}
        </p>
      )}

      <Button
        type="submit"
        disabled={status === 'sending'}
        size="lg"
        className="w-full bg-neutral-950 text-white hover:bg-neutral-800 sm:w-auto"
      >
        {status === 'sending' ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending…
          </>
        ) : (
          'Send inquiry'
        )}
      </Button>
    </form>
  );
}
