import { HugeiconsIcon } from '@hugeicons/react';
import {
  Copy01Icon,
  File01Icon,
  InformationCircleIcon,
} from '@hugeicons/core-free-icons';
import {
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
  GlassCard,
  GlassCounter,
  GlassTabs,
} from '@/components/liquid-glass';
import {
  GlassPopover,
  GlassPopoverClose,
  GlassPopoverContent,
  GlassPopoverDescription,
  GlassPopoverTitle,
  GlassPopoverTrigger,
} from '@/components/liquid-glass/glass-popover';
import { toast } from '@/components/liquid-glass/glass-toast';
import { MINERAL_PROFILES, type WaterVariant } from '@/data/valeron';
import { simulateTastingNotesExport } from '@/lib/concierge';
import type { UnitSystem } from './Navbar';

interface MineralShowcaseProps {
  variant: WaterVariant;
  onVariantChange: (next: WaterVariant) => void;
  units: UnitSystem;
}

export function MineralShowcase({
  variant,
  onVariantChange,
  units,
}: MineralShowcaseProps) {
  const profile = MINERAL_PROFILES[variant];
  const maxElementVal = Math.max(...profile.elements.map((e) => e.value));
  const displayTemp =
    units === 'metric'
      ? `${profile.idealTempC}°C`
      : `${Math.round((profile.idealTempC * 9) / 5 + 32)}°F`;
  const displayDepth =
    units === 'metric'
      ? `${profile.depthMeters} m`
      : `${Math.round(profile.depthMeters * 3.28084).toLocaleString()} ft`;

  const imageSrc =
    variant === 'still'
      ? '/images/still-reserve.jpg'
      : '/images/sparkling-reserve.jpg';

  const handleCopyProfile = () => {
    const summary = `${profile.name} — pH ${profile.ph}, TDS ${profile.tds} mg/L, ${profile.carbonation}`;
    navigator.clipboard?.writeText(summary).catch(() => undefined);
    toast.success('Tasting note copied', { description: summary });
  };

  const handleDownloadLab = () => {
    toast.promise(simulateTastingNotesExport('pdf'), {
      loading: 'Preparing mineral certificate…',
      success: (msg) => msg,
      error: 'Export failed.',
    });
  };

  return (
    <section
      id="composition"
      className="reveal-on-scroll relative py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Header + GlassTabs */}
        <div className="flex flex-col items-start justify-between gap-6 border-b border-slate-900/10 pb-8 md:flex-row md:items-end dark:border-white/12">
          <div>
            <p className="text-xs font-medium tracking-[0.22em] text-sky-800 uppercase dark:text-sky-300">
              Mineral Composition
            </p>
            <h2 className="font-display mt-2 text-[clamp(2rem,3.6vw,3.1rem)] leading-tight font-normal text-slate-950 dark:text-white">
              Two expressions of one glacier.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <GlassTabs
              aria-label="Select mineral water variant"
              size="md"
              value={variant}
              onValueChange={(next) => {
                if (next === 'still' || next === 'sparkling') onVariantChange(next);
              }}
              options={[
                { value: 'still', label: 'Still Reserve' },
                { value: 'sparkling', label: 'Sparkling Reserve' },
              ]}
            />
            <GlassButtonGroup aria-label="Mineral sheet actions" size="md">
              <GlassButtonGroupItem
                aria-label="Copy mineral tasting profile"
                onClick={handleCopyProfile}
              >
                <HugeiconsIcon icon={Copy01Icon} />
              </GlassButtonGroupItem>
              <GlassButtonGroupSeparator />
              <GlassButtonGroupItem
                aria-label="Export mineral certificate PDF"
                onClick={handleDownloadLab}
              >
                <HugeiconsIcon icon={File01Icon} />
              </GlassButtonGroupItem>
            </GlassButtonGroup>
          </div>
        </div>

        {/* Two-Column Composition Layout */}
        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Studio Bottle Portrait with Floating GlassCard Overlay */}
          <div className="relative lg:col-span-5">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem] border border-slate-900/10 dark:border-white/12">
              <img
                src={imageSrc}
                alt={`VALÉRON ${profile.name} fluted glass bottle`}
                width={768}
                height={1024}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-slate-950/65 to-transparent" />

              {/* Optical GlassCard floating over real photography */}
              <div className="absolute inset-x-4 bottom-4">
                <GlassCard className="flex items-center justify-between rounded-2xl px-4 py-3">
                  <div>
                    <p className="text-[11px] font-medium tracking-[0.16em] text-slate-700 uppercase dark:text-sky-200">
                      Serving Temp
                    </p>
                    <p className="font-display text-2xl font-medium tabular-nums text-slate-950 dark:text-white">
                      {displayTemp}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] font-medium tracking-[0.16em] text-slate-700 uppercase dark:text-sky-200">
                      Aquifer Depth
                    </p>
                    <p className="font-display text-2xl font-medium tabular-nums text-slate-950 dark:text-white">
                      {displayDepth}
                    </p>
                  </div>
                </GlassCard>
              </div>
            </div>
          </div>

          {/* Right Analysis Panel — plain architectural surface */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-3xl font-normal text-slate-950 sm:text-4xl dark:text-white">
                  {profile.name}
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  {profile.origin}
                </p>
              </div>

              <GlassPopover>
                <GlassPopoverTrigger
                  size="md"
                  material="tinted"
                  className="bg-sky-700/10 text-sky-950 dark:bg-sky-400/15 dark:text-sky-200"
                  icon={<HugeiconsIcon icon={InformationCircleIcon} />}
                >
                  Why pH {profile.ph}?
                </GlassPopoverTrigger>
                <GlassPopoverContent over="edge" align="end" className="w-72">
                  <GlassPopoverTitle>Natural Mineral Buffer</GlassPopoverTitle>
                  <GlassPopoverDescription>
                    Bicarbonates dissolved from ancient dolomitic limestone create a crisp, rounded
                    pH that pairs seamlessly with fine wines and delicate seafood without metallic
                    aftertaste.
                  </GlassPopoverDescription>
                  <div className="mt-4 flex justify-end">
                    <GlassPopoverClose variant="solid">Got it</GlassPopoverClose>
                  </div>
                </GlassPopoverContent>
              </GlassPopover>
            </div>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
              {profile.description}
            </p>
            <p className="mt-2 text-sm italic text-sky-900 dark:text-sky-300">
              “{profile.mouthfeel}”
            </p>

            {/* Rolling GlassCounter KPIs */}
            <div className="mt-8 grid grid-cols-3 gap-4 border-y border-slate-900/10 py-6 dark:border-white/12">
              <div>
                <p className="text-[11px] font-medium tracking-[0.16em] text-slate-500 uppercase dark:text-slate-400">
                  TDS (mg/L)
                </p>
                <p className="font-display mt-1 text-3xl font-medium tabular-nums text-slate-950 sm:text-4xl dark:text-white">
                  <GlassCounter value={profile.tds} />
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium tracking-[0.16em] text-slate-500 uppercase dark:text-slate-400">
                  Filtration (yrs)
                </p>
                <p className="font-display mt-1 text-3xl font-medium tabular-nums text-slate-950 sm:text-4xl dark:text-white">
                  <GlassCounter value={profile.filtrationYears} />
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium tracking-[0.16em] text-slate-500 uppercase dark:text-slate-400">
                  Pressure (bar)
                </p>
                <p className="font-display mt-1 text-3xl font-medium tabular-nums text-slate-950 sm:text-4xl dark:text-white">
                  <GlassCounter
                    value={profile.pressureBar}
                    format={{ minimumFractionDigits: 1, maximumFractionDigits: 1 }}
                  />
                </p>
              </div>
            </div>

            {/* Clean Architectural Mineral Bars */}
            <div className="mt-8 space-y-4">
              {profile.elements.map((el) => {
                const pct = Math.max(8, Math.round((el.value / maxElementVal) * 100));
                return (
                  <div key={el.symbol} className="space-y-1.5">
                    <div className="flex items-baseline justify-between text-sm">
                      <div className="flex items-center gap-2.5">
                        <span className="inline-flex w-14 justify-center rounded-md bg-slate-900/5 px-1.5 py-0.5 text-xs font-semibold tabular-nums text-sky-900 dark:bg-white/10 dark:text-sky-200">
                          {el.symbol}
                        </span>
                        <span className="font-medium text-slate-900 dark:text-white">
                          {el.name}
                        </span>
                        <span className="hidden text-xs text-slate-500 sm:inline dark:text-slate-400">
                          {el.role}
                        </span>
                      </div>
                      <span className="font-medium tabular-nums text-slate-900 dark:text-white">
                        {el.value.toFixed(1)} {el.unit}
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-900/8 dark:bg-white/10">
                      <div
                        className="h-full rounded-full transition-all duration-700 ease-out"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: el.color,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
