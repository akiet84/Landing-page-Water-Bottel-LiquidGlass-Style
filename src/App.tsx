import { useCallback, useEffect, useState } from 'react';
import { setGlassTempo, type GlassTempo } from '@/components/liquid-glass';
import { sweepFrom, sweepPage } from '@/components/liquid-glass/glass-sweep';
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast';
import { BOTTLE_EDITIONS, type BottleEdition, type WaterVariant } from '@/data/valeron';
import type { ReservationConfirmation } from '@/lib/concierge';
import { ConciergeDialog } from '@/components/landing/ConciergeDialog';
import { DiscoveryBar } from '@/components/landing/DiscoveryBar';
import { Footer } from '@/components/landing/Footer';
import { HeritageAndFaq } from '@/components/landing/HeritageAndFaq';
import { HeroSection } from '@/components/landing/HeroSection';
import { MineralShowcase } from '@/components/landing/MineralShowcase';
import { Navbar, type UnitSystem } from '@/components/landing/Navbar';
import { SignatureCollection } from '@/components/landing/SignatureCollection';
import { SommelierRitual } from '@/components/landing/SommelierRitual';

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [units, setUnits] = useState<UnitSystem>('metric');
  const [tempo, setTempo] = useState<GlassTempo>('default');
  const [showCaustics, setShowCaustics] = useState(true);

  // Mineral & Collection state
  const [variant, setVariant] = useState<WaterVariant>('still');
  const [collectionFilter, setCollectionFilter] = useState<'all' | WaterVariant>('all');

  // Interactive Sommelier Ritual state
  const [selectedEdition, setSelectedEdition] = useState<BottleEdition>(BOTTLE_EDITIONS[1]);
  const [servingTempC, setServingTempC] = useState(9);
  const [cases, setCases] = useState(2);
  const [chilledDispatch, setChilledDispatch] = useState(true);
  const [includeTastingNotes, setIncludeTastingNotes] = useState(true);
  const [crateReturn, setCrateReturn] = useState(true);
  const [includeGlassware, setIncludeGlassware] = useState(false);
  const [giftCard, setGiftCard] = useState(true);
  const [corkSeal, setCorkSeal] = useState(true);

  // Concierge reservation dialog
  const [conciergeOpen, setConciergeOpen] = useState(false);
  const [lastReservation, setLastReservation] = useState<ReservationConfirmation | null>(null);

  const applyDomTheme = useCallback((next: 'light' | 'dark') => {
    const root = document.documentElement;
    root.classList.toggle('dark', next === 'dark');
    root.setAttribute('data-theme', next);
    root.style.colorScheme = next;
    setTheme(next);
  }, []);

  useEffect(() => {
    applyDomTheme('light');
  }, [applyDomTheme]);

  const handleTempoChange = useCallback((next: GlassTempo) => {
    setTempo(next);
    setGlassTempo(next);
  }, []);

  const handleToggleTheme = useCallback(
    (sourceEl: HTMLElement | null) => {
      const next: 'light' | 'dark' = theme === 'light' ? 'dark' : 'light';
      const apply = () => {
        applyDomTheme(next);
        toast.info(next === 'dark' ? 'Abyssal Night activated' : 'Glacier Daylight activated', {
          description: 'Refractive glass optics recalibrated to ambient luminance.',
        });
      };

      const played = sweepPage({
        ...(sourceEl ? sweepFrom(sourceEl) : { from: 'top' as const }),
        colors:
          next === 'dark'
            ? ['#061321', '#0c4a6e', '#38bdf8', '#e0f2fe']
            : ['#0ea5e9', '#38bdf8', '#bae6fd', '#f0f9ff'],
        change: apply,
      });
      if (!played) apply();
    },
    [applyDomTheme, theme],
  );

  const handleNavigateSection = useCallback((sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleReserveEdition = useCallback((edition: BottleEdition) => {
    setSelectedEdition(edition);
    setServingTempC(edition.servingTempC);
    setVariant(edition.variant);
    setConciergeOpen(true);
  }, []);

  return (
    <div className="min-h-dvh bg-[var(--surface-canvas)] text-[var(--surface-ink)] transition-colors duration-300">
      <Navbar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        units={units}
        onUnitsChange={setUnits}
        tempo={tempo}
        onTempoChange={handleTempoChange}
        showCaustics={showCaustics}
        onShowCausticsChange={setShowCaustics}
        onOpenConcierge={() => setConciergeOpen(true)}
      />

      <main>
        <HeroSection
          units={units}
          showCaustics={showCaustics}
          onOpenConcierge={() => setConciergeOpen(true)}
          onExploreCollection={() => handleNavigateSection('collection')}
        />

        <DiscoveryBar onNavigateSection={handleNavigateSection} />

        <MineralShowcase
          variant={variant}
          onVariantChange={setVariant}
          units={units}
        />

        <SommelierRitual
          units={units}
          selectedEdition={selectedEdition}
          onEditionChange={(edition) => {
            setSelectedEdition(edition);
            setServingTempC(edition.servingTempC);
          }}
          servingTempC={servingTempC}
          onServingTempChange={setServingTempC}
          cases={cases}
          onCasesChange={setCases}
          chilledDispatch={chilledDispatch}
          onChilledDispatchChange={setChilledDispatch}
          includeTastingNotes={includeTastingNotes}
          onIncludeTastingNotesChange={setIncludeTastingNotes}
          crateReturn={crateReturn}
          onCrateReturnChange={setCrateReturn}
          includeGlassware={includeGlassware}
          onIncludeGlasswareChange={setIncludeGlassware}
          giftCard={giftCard}
          onGiftCardChange={setGiftCard}
          corkSeal={corkSeal}
          onCorkSealChange={setCorkSeal}
          onOpenConcierge={() => setConciergeOpen(true)}
        />

        <SignatureCollection
          filter={collectionFilter}
          onFilterChange={setCollectionFilter}
          units={units}
          onReserveEdition={handleReserveEdition}
        />

        <HeritageAndFaq />

        {lastReservation && (
          <section
            aria-label="Latest simulated reservation"
            className="mx-auto max-w-4xl px-5 py-10 sm:px-8"
          >
            <div className="flex flex-col items-start justify-between gap-4 rounded-3xl border border-sky-600/25 bg-sky-500/8 p-6 sm:flex-row sm:items-center dark:border-sky-400/25 dark:bg-sky-400/10">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-sky-800 uppercase dark:text-sky-300">
                  Latest Reservation · {lastReservation.reference}
                </p>
                <p className="font-display mt-1 text-2xl text-slate-950 dark:text-white">
                  {lastReservation.payload.cases}× {lastReservation.payload.editionName}
                </p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  Scheduled for {lastReservation.estimatedDispatch} · {lastReservation.payload.email}
                </p>
              </div>
              <span className="font-display text-3xl font-medium tabular-nums text-sky-900 dark:text-sky-200">
                ${lastReservation.payload.totalUsd}
              </span>
            </div>
          </section>
        )}
      </main>

      <Footer onOpenConcierge={() => setConciergeOpen(true)} />

      <ConciergeDialog
        open={conciergeOpen}
        onOpenChange={setConciergeOpen}
        selectedEdition={selectedEdition}
        onEditionChange={setSelectedEdition}
        cases={cases}
        chilledDispatch={chilledDispatch}
        includeTastingNotes={includeTastingNotes}
        includeGlassware={includeGlassware}
        onIncludeGlasswareChange={setIncludeGlassware}
        onIncludeTastingNotesChange={setIncludeTastingNotes}
        onReservationSuccess={setLastReservation}
      />

      <GlassToaster
        side="bottom"
        align="end"
        title="VALÉRON"
        aria-label="VALÉRON notifications"
        labels={{ less: 'Show less', clear: 'Clear' }}
      />
    </div>
  );
}
