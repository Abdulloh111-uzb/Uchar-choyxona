import type { ReactNode } from 'react';
import { BookOpen, Check, Search, ShoppingBag, Smile } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useTArray } from '../lib/useL';

export function SectionHeading({ title, sub, action }: { title: string; sub?: string; action?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-bold sm:text-4xl">{title}</h2>
        {sub && <p className="mt-2 text-muted">{sub}</p>}
      </div>
      {action}
    </div>
  );
}

const stepIcons = [Search, BookOpen, ShoppingBag, Smile];

export function HowSteps() {
  const { t } = useTranslation();
  const steps = useTArray<{ title: string; text: string }>()('steps');
  return (
    <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((s, i) => {
        const Icon = stepIcons[i] ?? Search;
        return (
          <li key={s.title} className="card relative p-6">
            <span className="absolute right-5 top-4 font-display text-5xl font-bold text-brand/10" aria-hidden>
              {i + 1}
            </span>
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand text-onbrand">
              <Icon className="h-6 w-6" aria-hidden />
            </span>
            <h3 className="mt-4 text-lg font-bold">
              <span className="sr-only">{t('nav.how')} {i + 1}: </span>
              {s.title}
            </h3>
            <p className="mt-1 text-sm text-muted">{s.text}</p>
          </li>
        );
      })}
    </ol>
  );
}

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((it) => (
        <li key={it} className="flex items-start gap-3">
          <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent text-[#242424]">
            <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
          </span>
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

export function PageHeader({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="bg-hero text-[#FFF8EE]">
      <div className="container-x py-12 sm:py-16">
        <h1 className="animate-fadeUp text-4xl font-bold sm:text-5xl">{title}</h1>
        {sub && <p className="mt-3 max-w-2xl text-[#FFF8EE]/80">{sub}</p>}
      </div>
    </div>
  );
}
