import { HugeiconsIcon } from '@hugeicons/react';
import {
  Award01Icon,
  DropletIcon,
  SparklesIcon,
} from '@hugeicons/core-free-icons';
import { useMemo } from 'react';
import {
  GlassSearch,
  type GlassSearchItem,
  type GlassSearchLayer,
} from '@/components/liquid-glass/glass-search';
import { toast } from '@/components/liquid-glass/glass-toast';
import {
  FAQ_ENTRIES,
  PAIRING_GUIDE_ITEMS,
  SOURCE_LAYER_ITEMS,
} from '@/data/valeron';

interface DiscoveryBarProps {
  onNavigateSection: (sectionId: string) => void;
}

export function DiscoveryBar({ onNavigateSection }: DiscoveryBarProps) {
  const layers = useMemo<GlassSearchLayer[]>(
    () => [
      {
        value: 'pairings',
        label: 'Pairings',
        icon: <HugeiconsIcon icon={SparklesIcon} />,
        items: PAIRING_GUIDE_ITEMS.map((item) => ({
          value: item.id,
          label: item.title,
          description: item.subtitle,
          keywords: [item.detail, item.category, 'water', 'pairing'],
        })),
      },
      {
        value: 'sources',
        label: 'Sources',
        icon: <HugeiconsIcon icon={DropletIcon} />,
        items: SOURCE_LAYER_ITEMS.map((item) => ({
          value: item.id,
          label: item.title,
          description: item.subtitle,
          keywords: [item.detail, 'alpine', 'spring', 'glass'],
        })),
        search: async (query, signal) => {
          await new Promise<void>((resolve, reject) => {
            const t = window.setTimeout(resolve, 260);
            signal.addEventListener('abort', () => {
              window.clearTimeout(t);
              reject(new DOMException('Aborted', 'AbortError'));
            });
          });
          const q = query.trim().toLowerCase();
          if (!q || !('silicacalciummagnesium'.includes(q) || q.includes('ph') || q.includes('tds'))) {
            return [];
          }
          return [
            {
              value: 'lab-report-2026',
              label: '2026 Hydro-Mineral Lab Analysis',
              description: 'pH 7.8 · Silica 14.8 mg/L · TDS 142 mg/L',
              keywords: ['ph', 'tds', 'silica', 'calcium', 'magnesium', 'lab'],
            },
          ];
        },
      },
      {
        value: 'faq',
        label: 'FAQ',
        icon: <HugeiconsIcon icon={Award01Icon} />,
        items: FAQ_ENTRIES.map((entry) => ({
          value: entry.id,
          label: entry.question,
          description: 'Concierge & Cellar Guide',
          keywords: [entry.answer, 'delivery', 'temperature', 'bottle'],
        })),
      },
    ],
    [],
  );

  const handleAction = (item: GlassSearchItem, layer: GlassSearchLayer) => {
    const target =
      layer.value === 'pairings'
        ? 'ritual'
        : layer.value === 'sources'
          ? 'composition'
          : 'faq';
    onNavigateSection(target);
    toast.info(item.label, {
      description: item.description ?? `Opened in ${layer.label}`,
    });
  };

  return (
    <section
      id="discover"
      aria-label="Search tasting pairings, alpine sources, and FAQs"
      className="caustic-band-bg relative z-30 border-y border-slate-900/8 py-10 dark:border-white/10"
    >
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-4 px-5 text-center sm:px-8">
        <p className="text-xs font-medium tracking-[0.22em] text-sky-900 uppercase dark:text-sky-300">
          Concierge Discovery
        </p>
        <div className="w-full max-w-xl">
          <GlassSearch
            label="Search VALÉRON pairings, sources, and questions"
            placeholder="Search oysters, espresso, aquifer, pH, delivery…"
            layers={layers}
            onAction={handleAction}
            className="w-full"
          />
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-300">
          Pause inside the field to reveal layer droplets — Pairings, Sources, and FAQ.
        </p>
      </div>
    </section>
  );
}
