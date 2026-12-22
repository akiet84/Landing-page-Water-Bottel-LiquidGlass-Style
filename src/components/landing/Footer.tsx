import { Field, FieldLabel } from '@ui-sdk/react/field';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  ArrowRight02Icon,
  CheckmarkCircle02Icon,
  Mail01Icon,
  SparklesIcon,
} from '@hugeicons/core-free-icons';
import { useState } from 'react';
import { GlassActionButton, GlassButton } from '@/components/liquid-glass';
import { GlassInput, GlassInputError } from '@/components/liquid-glass/glass-input';
import { toast } from '@/components/liquid-glass/glass-toast';
import { BOUTIQUE_LOCATIONS } from '@/data/valeron';
import { joinPrivateAllocation } from '@/lib/concierge';

interface FooterProps {
  onOpenConcierge: () => void;
}

export function Footer({ onOpenConcierge }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);
  const [invalidEmail, setInvalidEmail] = useState(false);

  const handleJoin = async () => {
    const trimmed = email.trim();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!ok) {
      setInvalidEmail(true);
      throw new Error('Please enter a valid email address.');
    }
    setInvalidEmail(false);
    const result = await joinPrivateAllocation(trimmed);
    setSubscribedEmail(result.email);
    setEmail('');
    toast.success('Welcome to the Private Allocation', {
      description: `Seasonal release invitations will arrive at ${result.email}.`,
    });
  };

  return (
    <footer className="caustic-dark-showcase relative overflow-hidden pt-20 pb-12 text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Private Allocation Band — home of the screen's SINGLE GlassActionButton */}
        <div className="grid items-center gap-10 border-b border-white/12 pb-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.22em] text-sky-300 uppercase">
              <HugeiconsIcon icon={SparklesIcon} size={14} />
              Private Allocation
            </p>
            <h2 className="font-display mt-3 text-[clamp(2rem,3.6vw,3.1rem)] leading-tight font-normal text-white">
              Receive the next alpine harvest release.
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-sky-100/75 sm:text-base">
              Members receive first notice of hand-numbered Collector’s Crates, seasonal mineral
              analyses, and private tasting salon invitations in Geneva, Paris, Zurich, and Tokyo.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
              <Field invalid={invalidEmail} className="flex-1">
                <FieldLabel className="mb-2 block text-xs font-medium tracking-[0.14em] text-sky-200/85 uppercase">
                  Email Address
                </FieldLabel>
                <GlassInput
                  size="lg"
                  type="email"
                  value={email}
                  onValueChange={(next) => {
                    setEmail(next);
                    if (invalidEmail) setInvalidEmail(false);
                  }}
                  placeholder="guest@domain.com"
                  autoComplete="email"
                  start={<HugeiconsIcon icon={Mail01Icon} />}
                  clearLabel="Clear email"
                  className="w-full"
                />
                <GlassInputError match={invalidEmail}>
                  Enter a valid email address to continue.
                </GlassInputError>
              </Field>

              {/* Single GlassActionButton on the screen */}
              <GlassActionButton
                size="lg"
                material="tinted"
                className="bg-sky-500 text-slate-950"
                pendingLabel="Enrolling"
                successLabel="Enrolled"
                resetAfter={4500}
                onAction={handleJoin}
              >
                Join Allocation
              </GlassActionButton>
            </div>

            {subscribedEmail && (
              <p className="mt-3 flex items-center gap-2 text-xs text-sky-300">
                <HugeiconsIcon icon={CheckmarkCircle02Icon} size={14} />
                Invitation preferences saved for {subscribedEmail}.
              </p>
            )}
          </div>
        </div>

        {/* Footer Grid */}
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <span className="font-display text-2xl font-semibold tracking-[0.14em] text-white">
              VALÉRON
            </span>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-sky-100/70">
              Alpine glacier mineral water bottled by natural gravity at 2,480 m in Haute-Savoie
              since 1892.
            </p>
            <div className="mt-5">
              <GlassButton
                size="md"
                material="clear"
                icon={<HugeiconsIcon icon={ArrowRight02Icon} />}
                iconPosition="right"
                onClick={onOpenConcierge}
              >
                Reserve Now
              </GlassButton>
            </div>
          </div>

          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-sky-300 uppercase">Explore</p>
            <ul className="mt-4 space-y-2.5 text-sm text-sky-100/75">
              <li><a href="#composition" className="transition-colors hover:text-white">Mineral Composition</a></li>
              <li><a href="#ritual" className="transition-colors hover:text-white">Sommelier Ritual</a></li>
              <li><a href="#collection" className="transition-colors hover:text-white">Signature Collection</a></li>
              <li><a href="#heritage" className="transition-colors hover:text-white">Heritage &amp; Archive</a></li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-sky-300 uppercase">Salons</p>
            <ul className="mt-4 space-y-2.5 text-sm text-sky-100/75">
              {BOUTIQUE_LOCATIONS.map((shop) => (
                <li key={shop.id}>
                  <span className="font-medium text-white">{shop.city}</span> — {shop.address.split(',')[0]}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-sky-300 uppercase">Concierge</p>
            <ul className="mt-4 space-y-2.5 text-sm text-sky-100/75">
              <li>concierge@valeron-alpine.com</li>
              <li>+41 22 518 1892</li>
              <li className="text-xs text-sky-200/60">
                Simulated reservation showcase built with React 19, Tailwind CSS v4, and Liquid Glass UI.
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-sky-100/55 sm:flex-row sm:items-center">
          <p>© 2026 VALÉRON Haute-Savoie. All rights reserved.</p>
          <p>Optical glass stewardship · Bottled at source · Zero pumps</p>
        </div>
      </div>
    </footer>
  );
}
