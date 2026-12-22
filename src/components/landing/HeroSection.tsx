import { HugeiconsIcon } from '@hugeicons/react';
import {
  ArrowRight02Icon,
  InformationCircleIcon,
  Location01Icon,
} from '@hugeicons/core-free-icons';
import {
  GlassBadge,
  GlassButton,
  GlassCard,
} from '@/components/liquid-glass';
import {
  GlassPopover,
  GlassPopoverClose,
  GlassPopoverContent,
  GlassPopoverDescription,
  GlassPopoverTitle,
  GlassPopoverTrigger,
} from '@/components/liquid-glass/glass-popover';
import type { UnitSystem } from './Navbar';

interface HeroSectionProps {
  units: UnitSystem;
  showCaustics: boolean;
  onOpenConcierge: () => void;
  onExploreCollection: () => void;
}

export function HeroSection({
  units,
  showCaustics,
  onOpenConcierge,
  onExploreCollection,
}: HeroSectionProps) {
  const elevationLabel = units === 'metric' ? '2,480 m' : '8,136 ft';
  const depthLabel = units === 'metric' ? '310 m' : '1,017 ft';
  const tempLabel = units === 'metric' ? '4.2 °C' : '39.6 °F';

  return (
    <section
      id="top"
      className="caustic-hero-bg relative isolate -mt-[76px] overflow-x-clip pt-[104px] pb-16 sm:pb-20 lg:pb-24"
    >
      {/* Full-bleed Studio Bottle Photography */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <img
          src="/images/hero-bottle.jpg"
          alt="VALÉRON Alpine Reserve crystal glass mineral water bottle standing on glacial marble with turquoise light caustics"
          width={1408}
          height={768}
          fetchPriority="high"
          className="h-full w-full object-cover object-[72%_center] opacity-95 transition-opacity duration-700 sm:object-[68%_center] dark:opacity-75"
        />
        {/* Gentle editorial vignette so left copy always has strong contrast in light and dark */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#eef5fb]/92 via-[#eef5fb]/62 to-transparent dark:from-[#060f19]/92 dark:via-[#060f19]/62 dark:to-[#060f19]/15" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[var(--surface-canvas)] to-transparent" />
        {showCaustics && (
          <div className="animate-caustic-drift absolute -top-24 left-[18%] h-[420px] w-[520px] rounded-full bg-radial from-sky-300/30 via-cyan-200/12 to-transparent dark:from-sky-400/20 dark:via-cyan-500/8" />
        )}
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
        {/* Left Editorial Column */}
        <div className="lg:col-span-6 xl:col-span-6">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <GlassBadge
              dotColor="#0ea5e9"
              className="bg-white/70 text-sky-900 dark:bg-sky-400/20 dark:text-sky-200"
            >
              2026
            </GlassBadge>
            <span className="text-xs font-medium tracking-[0.22em] text-slate-700 uppercase dark:text-sky-200/85">
              Haute-Savoie · French Alps
            </span>
          </div>

          <h1 className="font-display text-[clamp(2.75rem,5.4vw,4.9rem)] leading-[1.02] font-normal text-slate-950 dark:text-white">
            Glacier clarity,
            <br />
            <span className="italic text-sky-900 dark:text-sky-300">bottled in liquid glass.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg dark:text-slate-200/90">
            Drawn from an untouched granite aquifer {depthLabel} beneath the snowline, VALÉRON is
            filtered naturally for 42 years and sealed at the source in recyclable optical crystal.
          </p>

          {/* 48px (lg) Action Row */}
          <div className="mt-8 flex flex-wrap items-center gap-2.5">
            <GlassButton
              size="lg"
              material="tinted"
              className="bg-sky-700 text-white dark:bg-sky-500 dark:text-slate-950"
              icon={<HugeiconsIcon icon={ArrowRight02Icon} />}
              iconPosition="right"
              onClick={onOpenConcierge}
            >
              Reserve Allocation
            </GlassButton>

            <GlassButton size="lg" material="clear" onClick={onExploreCollection}>
              Explore Collection
            </GlassButton>

            {/* GlassPopover — button hides while open, includes GlassPopoverClose */}
            <GlassPopover>
              <GlassPopoverTrigger
                size="lg"
                material="clear"
                icon={<HugeiconsIcon icon={InformationCircleIcon} />}
                aria-label="Source provenance notes"
              >
                Source Notes
              </GlassPopoverTrigger>
              <GlassPopoverContent over="edge" align="start" className="w-80">
                <GlassPopoverTitle>Aiguille Blanche Sanctuary</GlassPopoverTitle>
                <GlassPopoverDescription>
                  Protected across 4,200 hectares of alpine granite since 1934. Every batch travels
                  solely by natural hydrostatic pressure with zero mechanical pumping or chemical
                  treatment.
                </GlassPopoverDescription>
                <div className="mt-3 flex items-center justify-between rounded-2xl bg-slate-900/5 px-3 py-2 text-xs text-slate-700 dark:bg-white/10 dark:text-slate-200">
                  <span className="flex items-center gap-1.5 font-medium">
                    <HugeiconsIcon icon={Location01Icon} size={14} />
                    45.88° N, 6.89° E
                  </span>
                  <span className="tabular-nums">{tempLabel} at spring</span>
                </div>
                <div className="mt-4 flex justify-end">
                  <GlassPopoverClose variant="solid">Close</GlassPopoverClose>
                </div>
              </GlassPopoverContent>
            </GlassPopover>
          </div>
        </div>

        {/* Right Floating Optical Telemetry Cards over the Bottle Caustics */}
        <div className="flex min-h-[260px] flex-col justify-end gap-3 sm:min-h-[340px] lg:col-span-6 lg:min-h-[470px] lg:items-end lg:pb-6">
          <div className="grid w-full max-w-sm grid-cols-2 gap-3">
            <GlassCard live={showCaustics} className="rounded-3xl p-4">
              <p className="text-[11px] font-medium tracking-[0.18em] text-slate-600 uppercase dark:text-sky-200/80">
                Altitude
              </p>
              <p className="font-display mt-1.5 text-3xl font-medium tabular-nums text-slate-950 dark:text-white">
                {elevationLabel}
              </p>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                Aiguille Blanche
              </p>
            </GlassCard>

            <GlassCard live={showCaustics} className="rounded-3xl p-4">
              <p className="text-[11px] font-medium tracking-[0.18em] text-slate-600 uppercase dark:text-sky-200/80">
                Balance
              </p>
              <p className="font-display mt-1.5 text-3xl font-medium tabular-nums text-slate-950 dark:text-white">
                pH 7.8
              </p>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                Naturally alkaline
              </p>
            </GlassCard>

            <GlassCard live={showCaustics} className="col-span-2 flex items-center justify-between rounded-3xl px-5 py-3.5">
              <div>
                <p className="text-[11px] font-medium tracking-[0.18em] text-slate-600 uppercase dark:text-sky-200/80">
                  Subterranean Cycle
                </p>
                <p className="font-display text-2xl font-medium tabular-nums text-slate-950 dark:text-white">
                  42 Years
                </p>
              </div>
              <span className="rounded-full bg-sky-600/12 px-3 py-1 text-xs font-medium tabular-nums text-sky-900 dark:bg-sky-400/20 dark:text-sky-200">
                142 mg/L TDS
              </span>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}
