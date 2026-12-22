import { HugeiconsIcon } from '@hugeicons/react';
import {
  ArrowRight02Icon,
  GiftIcon,
  ShoppingBag02Icon,
} from '@hugeicons/core-free-icons';
import {
  GlassBadge,
  GlassButton,
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
  GlassCard,
  GlassTabs,
} from '@/components/liquid-glass';
import { toast } from '@/components/liquid-glass/glass-toast';
import { BOTTLE_EDITIONS, type BottleEdition, type WaterVariant } from '@/data/valeron';
import type { UnitSystem } from './Navbar';

type CollectionFilter = 'all' | WaterVariant;

interface SignatureCollectionProps {
  filter: CollectionFilter;
  onFilterChange: (next: CollectionFilter) => void;
  units: UnitSystem;
  onReserveEdition: (edition: BottleEdition) => void;
}

export function SignatureCollection({
  filter,
  onFilterChange,
  units,
  onReserveEdition,
}: SignatureCollectionProps) {
  const visible =
    filter === 'all'
      ? BOTTLE_EDITIONS
      : BOTTLE_EDITIONS.filter((item) => item.variant === filter);

  const formatVolume = (ml: number) =>
    units === 'metric' ? `${ml} ml` : `${(ml * 0.033814).toFixed(1)} fl oz`;

  const formatTemp = (c: number) =>
    units === 'metric' ? `${c}°C` : `${Math.round((c * 9) / 5 + 32)}°F`;

  return (
    <section
      id="collection"
      className="reveal-on-scroll relative py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header Row */}
        <div className="flex flex-col items-start justify-between gap-6 border-b border-slate-900/10 pb-8 md:flex-row md:items-end dark:border-white/12">
          <div>
            <p className="text-xs font-medium tracking-[0.22em] text-sky-800 uppercase dark:text-sky-300">
              Signature Collection
            </p>
            <h2 className="font-display mt-2 text-[clamp(2rem,3.6vw,3.1rem)] leading-tight font-normal text-slate-950 dark:text-white">
              Sculpted vessels for the table.
            </h2>
          </div>

          <GlassTabs
            aria-label="Filter bottle collection"
            size="md"
            value={filter}
            onValueChange={(next) => {
              if (next === 'all' || next === 'still' || next === 'sparkling') {
                onFilterChange(next);
              }
            }}
            options={[
              { value: 'all', label: 'All Editions' },
              { value: 'still', label: 'Still' },
              { value: 'sparkling', label: 'Sparkling' },
            ]}
          />
        </div>

        {/* Editions Grid */}
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {visible.map((edition) => (
            <article
              key={edition.id}
              className="group flex flex-col overflow-hidden rounded-[2rem] border border-slate-900/10 bg-white/70 transition-colors dark:border-white/12 dark:bg-slate-950/60"
            >
              {/* Photography Stage with floating GlassCard & GlassBadge */}
              <div className="relative aspect-[16/11] overflow-hidden bg-slate-200 dark:bg-slate-900">
                <img
                  src={edition.image}
                  alt={`VALÉRON ${edition.name} — ${edition.subtitle}`}
                  width={960}
                  height={660}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent" />

                {edition.badge && (
                  <div className="absolute top-4 left-4">
                    <GlassBadge
                      dotColor={edition.variant === 'sparkling' ? '#38bdf8' : '#e2e8f0'}
                      className="bg-slate-950/45 text-white"
                    >
                      {edition.badge}
                    </GlassBadge>
                  </div>
                )}

                <div className="absolute inset-x-4 bottom-4">
                  <GlassCard className="flex items-center justify-between rounded-2xl px-4 py-2.5">
                    <span className="text-xs font-medium tracking-[0.08em] text-slate-800 uppercase dark:text-sky-100">
                      {formatVolume(edition.volumeMl)} · Serve at {formatTemp(edition.servingTempC)}
                    </span>
                    <span className="font-display text-2xl font-medium tabular-nums text-slate-950 dark:text-white">
                      ${edition.priceUsd}
                    </span>
                  </GlassCard>
                </div>
              </div>

              {/* Clean Editorial Details */}
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl font-medium text-slate-950 sm:text-3xl dark:text-white">
                      {edition.name}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-sky-800 dark:text-sky-300">
                      {edition.subtitle} · {edition.packLabel}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {edition.tastingNotes}
                </p>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {edition.specifications.map((spec) => (
                    <li
                      key={spec}
                      className="rounded-full border border-slate-900/10 bg-slate-900/4 px-3 py-1 text-xs text-slate-700 dark:border-white/12 dark:bg-white/6 dark:text-slate-200"
                    >
                      {spec}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-900/10 pt-5 dark:border-white/10">
                  <GlassButton
                    size="md"
                    material="tinted"
                    className="bg-sky-700 text-white dark:bg-sky-500 dark:text-slate-950"
                    icon={<HugeiconsIcon icon={ArrowRight02Icon} />}
                    iconPosition="right"
                    onClick={() => onReserveEdition(edition)}
                  >
                    Reserve Case
                  </GlassButton>

                  <GlassButtonGroup aria-label={`Quick actions for ${edition.name}`} size="md">
                    <GlassButtonGroupItem
                      aria-label={`Save ${edition.name} as gift idea`}
                      onClick={() =>
                        toast.success('Added to gifting shortlist', {
                          description: `${edition.name} (${edition.packLabel}) saved.`,
                        })
                      }
                    >
                      <HugeiconsIcon icon={GiftIcon} />
                    </GlassButtonGroupItem>
                    <GlassButtonGroupSeparator />
                    <GlassButtonGroupItem
                      aria-label={`Add ${edition.name} to concierge brief`}
                      onClick={() => {
                        onReserveEdition(edition);
                        toast.info('Edition selected in Concierge');
                      }}
                    >
                      <HugeiconsIcon icon={ShoppingBag02Icon} />
                    </GlassButtonGroupItem>
                  </GlassButtonGroup>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
