import { HugeiconsIcon } from '@hugeicons/react';
import {
  CheckmarkCircle02Icon,
  ThermometerIcon,
} from '@hugeicons/core-free-icons';
import { useMemo } from 'react';
import {
  GlassCard,
  GlassCounter,
  GlassSlideToConfirm,
} from '@/components/liquid-glass';
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox';
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider';
import { Switch } from '@/components/liquid-glass/controls/Switch';
import { GlassSelect } from '@/components/liquid-glass/glass-select';
import { toast } from '@/components/liquid-glass/glass-toast';
import { BOTTLE_EDITIONS, type BottleEdition } from '@/data/valeron';
import type { UnitSystem } from './Navbar';

interface SommelierRitualProps {
  units: UnitSystem;
  selectedEdition: BottleEdition;
  onEditionChange: (edition: BottleEdition) => void;
  servingTempC: number;
  onServingTempChange: (next: number) => void;
  cases: number;
  onCasesChange: (next: number) => void;
  chilledDispatch: boolean;
  onChilledDispatchChange: (next: boolean) => void;
  includeTastingNotes: boolean;
  onIncludeTastingNotesChange: (next: boolean) => void;
  crateReturn: boolean;
  onCrateReturnChange: (next: boolean) => void;
  includeGlassware: boolean;
  onIncludeGlasswareChange: (next: boolean) => void;
  giftCard: boolean;
  onGiftCardChange: (next: boolean) => void;
  corkSeal: boolean;
  onCorkSealChange: (next: boolean) => void;
  onOpenConcierge: () => void;
}

export function SommelierRitual({
  units,
  selectedEdition,
  onEditionChange,
  servingTempC,
  onServingTempChange,
  cases,
  onCasesChange,
  chilledDispatch,
  onChilledDispatchChange,
  includeTastingNotes,
  onIncludeTastingNotesChange,
  crateReturn,
  onCrateReturnChange,
  includeGlassware,
  onIncludeGlasswareChange,
  giftCard,
  onGiftCardChange,
  corkSeal,
  onCorkSealChange,
  onOpenConcierge,
}: SommelierRitualProps) {
  const editionOptions = useMemo(
    () =>
      BOTTLE_EDITIONS.map((ed) => ({
        value: ed.id,
        label: `${ed.name} — $${ed.priceUsd}`,
      })),
    [],
  );

  const tastingNote =
    servingTempC <= 7
      ? 'Crisp & crystalline — ideal for sparkling micro-bubbles and raw oysters.'
      : servingTempC <= 10
        ? 'Balanced & silky — the classic sommelier window for fine dining tables.'
        : 'Expressive & velvety — reveals soft silica glide beside espresso or white tea.';

  const displayTemp =
    units === 'metric'
      ? servingTempC
      : Math.round((servingTempC * 9) / 5 + 32);

  const totalUsd =
    selectedEdition.priceUsd * cases +
    (includeGlassware ? 48 : 0) +
    (chilledDispatch ? 14 : 0);

  const handleRequestTasting = () =>
    new Promise<void>((resolve) => {
      window.setTimeout(() => {
        toast.success('Private tasting brief prepared', {
          description: `${cases}× ${selectedEdition.name} at ${displayTemp}°${units === 'metric' ? 'C' : 'F'} — opening concierge.`,
        });
        onOpenConcierge();
        resolve();
      }, 700);
    });

  return (
    <section
      id="ritual"
      className="caustic-band-bg reveal-on-scroll relative border-y border-slate-900/10 py-20 sm:py-24 lg:py-28 dark:border-white/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-12 max-w-2xl">
          <p className="text-xs font-medium tracking-[0.22em] text-sky-800 uppercase dark:text-sky-300">
            Interactive Sommelier Ritual
          </p>
          <h2 className="font-display mt-2 text-[clamp(2rem,3.6vw,3.1rem)] leading-tight font-normal text-slate-950 dark:text-white">
            Tune your cellar allocation.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-700 dark:text-slate-300">
            Adjust serving temperature, edition, and white-glove dispatch options. Every control
            renders with real-time WebGL2 optical glass refraction.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Interactive Controls Panel (plain surface per Liquid Glass layout rules) */}
          <div className="space-y-8 rounded-[2rem] border border-slate-900/10 bg-white/65 p-6 sm:p-8 lg:col-span-7 dark:border-white/12 dark:bg-slate-950/55">
            {/* Edition GlassSelect */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <GlassSelect
                label="Bottle Edition"
                options={editionOptions}
                value={selectedEdition.id}
                onValueChange={(next) => {
                  const found = BOTTLE_EDITIONS.find((ed) => ed.id === next);
                  if (found) onEditionChange(found);
                }}
                className="w-full sm:w-80"
              />
              <div className="flex h-12 items-center gap-2 rounded-full border border-slate-900/10 bg-slate-900/4 px-4 text-sm text-slate-700 dark:border-white/12 dark:bg-white/6 dark:text-slate-200">
                <HugeiconsIcon icon={ThermometerIcon} size={16} />
                <span className="tabular-nums">Ideal {units === 'metric' ? `${selectedEdition.servingTempC}°C` : `${Math.round((selectedEdition.servingTempC * 9) / 5 + 32)}°F`}</span>
              </div>
            </div>

            {/* RangeSliders */}
            <div className="space-y-6 border-t border-slate-900/10 pt-6 dark:border-white/10">
              <RangeSlider
                label="Chilling Temperature (°C)"
                value={servingTempC}
                onChange={onServingTempChange}
                min={4}
                max={16}
                step={1}
                size="md"
                showValue
                color="#0284c7"
              />

              <RangeSlider
                label="Allocation Quantity (Cases)"
                value={cases}
                onChange={onCasesChange}
                min={1}
                max={6}
                step={1}
                size="md"
                showValue
                color="#0369a1"
              />
            </div>

            {/* Switches */}
            <div className="space-y-4 border-t border-slate-900/10 pt-6 dark:border-white/10">
              <p className="text-xs font-medium tracking-[0.16em] text-slate-500 uppercase dark:text-slate-400">
                Dispatch Services
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                <Switch
                  label="Chilled Dispatch"
                  description="Insulated 8–14°C crate (+$14)"
                  checked={chilledDispatch}
                  onChange={onChilledDispatchChange}
                  size="md"
                  color="#0284c7"
                />
                <Switch
                  label="Sommelier Dossier"
                  description="Mineral certificate & pairings"
                  checked={includeTastingNotes}
                  onChange={onIncludeTastingNotesChange}
                  size="md"
                  color="#0284c7"
                />
                <Switch
                  label="Crate Return Loop"
                  description="Collect empty flint glass"
                  checked={crateReturn}
                  onChange={onCrateReturnChange}
                  size="md"
                  color="#0284c7"
                />
              </div>
            </div>

            {/* Checkboxes */}
            <div className="space-y-3 border-t border-slate-900/10 pt-6 dark:border-white/10">
              <p className="text-xs font-medium tracking-[0.16em] text-slate-500 uppercase dark:text-slate-400">
                Presentation Details
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <Checkbox
                  label="Fluted Crystal Glasses (+$48)"
                  description="Pair of mouth-blown tumblers"
                  checked={includeGlassware}
                  onChange={onIncludeGlasswareChange}
                  size="md"
                  color="#0284c7"
                />
                <Checkbox
                  label="Hand-Numbered Gift Card"
                  description="Complimentary wax seal"
                  checked={giftCard}
                  onChange={onGiftCardChange}
                  size="md"
                  color="#0284c7"
                />
                <Checkbox
                  label="Zero-Plastic Cork Gasket"
                  description="Natural alpine seal"
                  checked={corkSeal}
                  onChange={onCorkSealChange}
                  size="md"
                  color="#0284c7"
                />
              </div>
            </div>
          </div>

          {/* Right Live Optical Preview Card */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-slate-900/10 p-6 sm:p-8 lg:col-span-5 dark:border-white/12">
            {/* Rich Studio Image Backdrop so GlassCard + GlassSlideToConfirm bend real visuals */}
            <img
              src={selectedEdition.image}
              alt={selectedEdition.name}
              width={768}
              height={1024}
              loading="lazy"
              className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover object-center opacity-90"
            />
            <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-slate-950/88 via-slate-950/42 to-slate-950/32" />

            <div className="space-y-4">
              <GlassCard className="rounded-2xl p-4">
                <p className="text-[11px] font-medium tracking-[0.18em] text-slate-700 uppercase dark:text-sky-200">
                  Live Pairing Profile
                </p>
                <p className="font-display mt-1 text-2xl font-medium text-slate-950 dark:text-white">
                  {selectedEdition.name}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                  {tastingNote}
                </p>
              </GlassCard>

              <div className="flex flex-wrap gap-2">
                {chilledDispatch && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/18 px-3 py-1 text-xs text-white backdrop-blur-md">
                    <HugeiconsIcon icon={CheckmarkCircle02Icon} size={12} /> Chilled crate
                  </span>
                )}
                {crateReturn && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/18 px-3 py-1 text-xs text-white backdrop-blur-md">
                    <HugeiconsIcon icon={CheckmarkCircle02Icon} size={12} /> Closed-loop return
                  </span>
                )}
                {includeGlassware && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/18 px-3 py-1 text-xs text-white backdrop-blur-md">
                    <HugeiconsIcon icon={CheckmarkCircle02Icon} size={12} /> Crystal stemware
                  </span>
                )}
              </div>
            </div>

            <div className="mt-16 space-y-5">
              <GlassCard className="rounded-2xl px-5 py-4">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-medium tracking-[0.16em] text-slate-700 uppercase dark:text-sky-200">
                      Serving Temp
                    </p>
                    <p className="font-display text-3xl font-medium tabular-nums text-slate-950 dark:text-white">
                      <GlassCounter value={displayTemp} follow />°{units === 'metric' ? 'C' : 'F'}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] font-medium tracking-[0.16em] text-slate-700 uppercase dark:text-sky-200">
                      Estimated Total
                    </p>
                    <p className="font-display text-4xl font-medium tabular-nums text-slate-950 dark:text-white">
                      $<GlassCounter value={totalUsd} follow />
                    </p>
                  </div>
                </div>
              </GlassCard>

              <GlassSlideToConfirm
                size="md"
                mirror
                pendingLabel="Preparing brief"
                successLabel="Brief ready"
                resetAfter={3200}
                fillClassName="bg-sky-500 text-slate-950"
                onConfirm={handleRequestTasting}
                className="w-full"
              >
                Slide to proceed to reservation
              </GlassSlideToConfirm>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
