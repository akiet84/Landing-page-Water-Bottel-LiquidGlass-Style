import { HugeiconsIcon } from '@hugeicons/react';
import {
  Copy01Icon,
  Csv01Icon,
  DropletIcon,
  File01Icon,
  Moon02Icon,
  MoreHorizontalIcon,
  SlidersHorizontalIcon,
  Sun03Icon,
} from '@hugeicons/core-free-icons';
import {
  GlassButton,
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
  type GlassTempo,
} from '@/components/liquid-glass';
import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuSeparator,
  GlassDropdownMenuTrigger,
} from '@/components/liquid-glass/glass-dropdown-menu';
import {
  GlassMenu,
  GlassMenuCheckboxItem,
  GlassMenuContent,
  GlassMenuGroup,
  GlassMenuItem,
  GlassMenuLabel,
  GlassMenuRadioGroup,
  GlassMenuRadioItem,
  GlassMenuSeparator,
  GlassMenuSub,
  GlassMenuSubContent,
  GlassMenuSubTrigger,
  GlassMenuTrigger,
} from '@/components/liquid-glass/glass-menu';
import { toast } from '@/components/liquid-glass/glass-toast';
import { simulateTastingNotesExport } from '@/lib/concierge';

export type UnitSystem = 'metric' | 'imperial';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: (sourceEl: HTMLElement | null) => void;
  units: UnitSystem;
  onUnitsChange: (units: UnitSystem) => void;
  tempo: GlassTempo;
  onTempoChange: (tempo: GlassTempo) => void;
  showCaustics: boolean;
  onShowCausticsChange: (next: boolean) => void;
  onOpenConcierge: () => void;
}

const NAV_LINKS = [
  { href: '#composition', label: 'Composition' },
  { href: '#ritual', label: 'Ritual' },
  { href: '#collection', label: 'Collection' },
  { href: '#heritage', label: 'Heritage' },
];

export function Navbar({
  theme,
  onToggleTheme,
  units,
  onUnitsChange,
  tempo,
  onTempoChange,
  showCaustics,
  onShowCausticsChange,
  onOpenConcierge,
}: NavbarProps) {
  const handleExport = (format: 'pdf' | 'csv') => {
    toast.promise(simulateTastingNotesExport(format), {
      loading: `Preparing ${format.toUpperCase()} dossier…`,
      success: (msg) => msg,
      error: 'Unable to prepare export right now.',
    });
  };

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => undefined);
    toast.success('Boutique link copied', {
      description: 'Ready to share with private guests.',
    });
  };

  return (
    <header className="sticky top-0 z-40 px-4 pt-3 sm:px-6 lg:px-10">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-full border border-slate-900/10 bg-white/55 px-3 py-2 backdrop-blur-xl dark:border-white/12 dark:bg-slate-950/55"
      >
        {/* Brand Mark */}
        <a
          href="#top"
          className="focus-ring-alpine flex shrink-0 items-center gap-2.5 rounded-full px-2 py-1"
        >
          <span className="flex size-8 items-center justify-center rounded-full border border-sky-700/20 bg-sky-500/12 text-sky-900 dark:border-sky-300/25 dark:bg-sky-400/15 dark:text-sky-200">
            <HugeiconsIcon icon={DropletIcon} size={16} />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-lg font-semibold tracking-[0.14em] text-slate-950 dark:text-white">
              VALÉRON
            </span>
            <span className="hidden text-[9px] font-medium tracking-[0.26em] text-slate-600 uppercase sm:inline dark:text-slate-300">
              Est. 1892
            </span>
          </div>
        </a>

        {/* Center Editorial Links */}
        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="focus-ring-alpine rounded-full px-3.5 py-2 text-xs font-medium tracking-[0.06em] text-slate-700 uppercase transition-colors hover:bg-slate-900/6 hover:text-slate-950 dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right Liquid Glass Controls — Uniform 40px (md) row */}
        <div className="flex items-center gap-2">
          {/* Preferences GlassMenu */}
          <GlassMenu>
            <GlassMenuTrigger
              aria-label="Cellar preferences"
              className="w-10 !px-0"
              icon={<HugeiconsIcon icon={SlidersHorizontalIcon} />}
            />
            <GlassMenuContent side="bottom" align="end">
              <GlassMenuGroup>
                <GlassMenuLabel>Display</GlassMenuLabel>
                <GlassMenuCheckboxItem
                  value="caustics"
                  checked={showCaustics}
                  onCheckedChange={(checked) => onShowCausticsChange(Boolean(checked))}
                >
                  Ambient caustic light
                </GlassMenuCheckboxItem>
              </GlassMenuGroup>
              <GlassMenuSeparator />
              <GlassMenuGroup>
                <GlassMenuLabel>Measurement Units</GlassMenuLabel>
                <GlassMenuRadioGroup
                  value={units}
                  onValueChange={(next) => {
                    if (next === 'metric' || next === 'imperial') onUnitsChange(next);
                  }}
                >
                  <GlassMenuRadioItem value="metric">Metric (ml · °C · m)</GlassMenuRadioItem>
                  <GlassMenuRadioItem value="imperial">Imperial (fl oz · °F · ft)</GlassMenuRadioItem>
                </GlassMenuRadioGroup>
              </GlassMenuGroup>
              <GlassMenuSeparator />
              <GlassMenuSub>
                <GlassMenuSubTrigger>Motion Tempo</GlassMenuSubTrigger>
                <GlassMenuSubContent>
                  <GlassMenuRadioGroup
                    value={tempo}
                    onValueChange={(next) => {
                      if (next === 'default' || next === 'quick') {
                        onTempoChange(next);
                        toast.info(`Glass tempo set to ${next === 'quick' ? 'Quick' : 'Editorial'}`);
                      }
                    }}
                  >
                    <GlassMenuRadioItem value="default">Editorial (Fluid)</GlassMenuRadioItem>
                    <GlassMenuRadioItem value="quick">Quick (Crisp)</GlassMenuRadioItem>
                  </GlassMenuRadioGroup>
                </GlassMenuSubContent>
              </GlassMenuSub>
              <GlassMenuSeparator />
              <GlassMenuItem shortcut="⌘K" onSelect={() => document.getElementById('discover')?.scrollIntoView({ behavior: 'smooth' })}>
                Search pairings
              </GlassMenuItem>
            </GlassMenuContent>
          </GlassMenu>

          {/* Grouped Theme Sweep + Quick Actions Dropdown */}
          <GlassDropdownMenu>
            <GlassButtonGroup
              aria-label="Atmosphere and dossier actions"
              size="md"
              material="clear"
            >
              <GlassButtonGroupItem
                aria-label={theme === 'light' ? 'Switch to Abyssal Night' : 'Switch to Glacier Daylight'}
                onClick={(e) => onToggleTheme(e.currentTarget)}
              >
                <HugeiconsIcon icon={theme === 'light' ? Moon02Icon : Sun03Icon} />
              </GlassButtonGroupItem>
              <GlassButtonGroupSeparator />
              <GlassDropdownMenuTrigger asChild>
                <GlassButtonGroupItem aria-label="More options">
                  <HugeiconsIcon icon={MoreHorizontalIcon} />
                </GlassButtonGroupItem>
              </GlassDropdownMenuTrigger>
            </GlassButtonGroup>

            <GlassDropdownMenuContent>
              <GlassDropdownMenuItem onSelect={() => handleExport('pdf')}>
                <HugeiconsIcon icon={File01Icon} />
                Mineral Certificate (PDF)
              </GlassDropdownMenuItem>
              <GlassDropdownMenuItem onSelect={() => handleExport('csv')}>
                <HugeiconsIcon icon={Csv01Icon} />
                Composition Data (CSV)
              </GlassDropdownMenuItem>
              <GlassDropdownMenuSeparator />
              <GlassDropdownMenuItem onSelect={handleCopyLink}>
                <HugeiconsIcon icon={Copy01Icon} />
                Copy Boutique Link
              </GlassDropdownMenuItem>
            </GlassDropdownMenuContent>
          </GlassDropdownMenu>

          {/* Primary CTA */}
          <GlassButton
            size="md"
            material="tinted"
            className="hidden bg-sky-700 text-white sm:inline-flex dark:bg-sky-500 dark:text-slate-950"
            onClick={onOpenConcierge}
          >
            Reserve
          </GlassButton>
        </div>
      </nav>
    </header>
  );
}
