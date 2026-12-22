import { Field, FieldLabel } from '@ui-sdk/react/field';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  DropletIcon,
  Mail01Icon,
  UserIcon,
} from '@hugeicons/core-free-icons';
import { useEffect, useMemo, useState } from 'react';
import { GlassSlideToConfirm } from '@/components/liquid-glass';
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox';
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel';
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogIcon,
  GlassDialogTitle,
  createConfirm,
} from '@/components/liquid-glass/glass-dialog';
import { GlassInput, GlassInputError } from '@/components/liquid-glass/glass-input';
import { GlassSelect } from '@/components/liquid-glass/glass-select';
import { toast } from '@/components/liquid-glass/glass-toast';
import { BOTTLE_EDITIONS, type BottleEdition } from '@/data/valeron';
import { submitReservation, type ReservationConfirmation } from '@/lib/concierge';

interface ConciergeDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedEdition: BottleEdition;
  onEditionChange: (edition: BottleEdition) => void;
  cases: number;
  chilledDispatch: boolean;
  includeTastingNotes: boolean;
  includeGlassware: boolean;
  onIncludeGlasswareChange: (next: boolean) => void;
  onIncludeTastingNotesChange: (next: boolean) => void;
  onReservationSuccess: (confirmation: ReservationConfirmation) => void;
}

const DEFAULT_DELIVERY_ISO = () => {
  const d = new Date(Date.now() + 86400000 * 2);
  d.setHours(10, 30, 0, 0);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

export function ConciergeDialog({
  open,
  onOpenChange,
  selectedEdition,
  onEditionChange,
  cases,
  chilledDispatch,
  includeTastingNotes,
  includeGlassware,
  onIncludeGlasswareChange,
  onIncludeTastingNotesChange,
  onReservationSuccess,
}: ConciergeDialogProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [deliveryIso, setDeliveryIso] = useState<string>(DEFAULT_DELIVERY_ISO);
  const [nameInvalid, setNameInvalid] = useState(false);
  const [emailInvalid, setEmailInvalid] = useState(false);

  const confirmDiscard = useMemo(() => createConfirm(), []);

  const isDirty = fullName.trim().length > 0 || email.trim().length > 0;

  useEffect(() => {
    if (!open) {
      setNameInvalid(false);
      setEmailInvalid(false);
    }
  }, [open]);

  const editionOptions = useMemo(
    () =>
      BOTTLE_EDITIONS.map((ed) => ({
        value: ed.id,
        label: `${ed.name} — $${ed.priceUsd}`,
      })),
    [],
  );

  const totalUsd =
    selectedEdition.priceUsd * cases +
    (includeGlassware ? 48 : 0) +
    (chilledDispatch ? 14 : 0);

  const handleCloseAttempt = async () => {
    if (!isDirty) {
      onOpenChange(false);
      return;
    }
    const discard = await confirmDiscard();
    if (discard) {
      setFullName('');
      setEmail('');
      onOpenChange(false);
    }
  };

  const handleConfirmSlide = async () => {
    const cleanName = fullName.trim();
    const cleanEmail = email.trim();
    const validName = cleanName.length >= 2;
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail);

    setNameInvalid(!validName);
    setEmailInvalid(!validEmail);

    if (!validName || !validEmail) {
      throw new Error('Please complete your name and email address.');
    }

    const result = await submitReservation({
      fullName: cleanName,
      email: cleanEmail,
      editionId: selectedEdition.id,
      editionName: `${selectedEdition.name} (${selectedEdition.subtitle})`,
      cases,
      deliveryIso,
      includeGlassware,
      includeTastingNotes,
      chilledDispatch,
      totalUsd,
    });

    onReservationSuccess(result);
    toast.success(`Reservation ${result.reference} confirmed`, {
      description: `${cases}× ${selectedEdition.name} scheduled for ${result.estimatedDispatch}.`,
    });
    setFullName('');
    setEmail('');
    onOpenChange(false);
  };

  return (
    <>
      <GlassDialog
        open={open}
        onOpenChange={(next) => {
          if (!next) {
            void handleCloseAttempt();
          } else {
            onOpenChange(true);
          }
        }}
      >
        <GlassDialogContent>
          <GlassDialogIcon>
            <HugeiconsIcon icon={DropletIcon} size={24} />
          </GlassDialogIcon>
          <GlassDialogTitle>Reserve Private Allocation</GlassDialogTitle>
          <GlassDialogDescription>
            Simulated concierge booking — confirm your preferred edition and chilled delivery window.
          </GlassDialogDescription>

          {/* Scrollable inner body (never put overflow-y-auto on GlassDialogContent) */}
          <div className="max-h-[54dvh] min-h-0 space-y-4 overflow-y-auto px-0.5 py-1">
            <Field invalid={nameInvalid}>
              <FieldLabel className="mb-1.5 block text-xs font-medium tracking-[0.06em] uppercase opacity-80">
                Full Name
              </FieldLabel>
              <GlassInput
                size="lg"
                value={fullName}
                onValueChange={(next) => {
                  setFullName(next);
                  if (nameInvalid) setNameInvalid(false);
                }}
                placeholder="Claire Beaumont"
                autoComplete="name"
                start={<HugeiconsIcon icon={UserIcon} />}
                clearLabel="Clear name"
                className="w-full"
              />
              <GlassInputError match={nameInvalid}>
                Please enter your full name.
              </GlassInputError>
            </Field>

            <Field invalid={emailInvalid}>
              <FieldLabel className="mb-1.5 block text-xs font-medium tracking-[0.06em] uppercase opacity-80">
                Email Address
              </FieldLabel>
              <GlassInput
                size="lg"
                type="email"
                value={email}
                onValueChange={(next) => {
                  setEmail(next);
                  if (emailInvalid) setEmailInvalid(false);
                }}
                placeholder="claire@atelier.ch"
                autoComplete="email"
                start={<HugeiconsIcon icon={Mail01Icon} />}
                clearLabel="Clear email"
                className="w-full"
              />
              <GlassInputError match={emailInvalid}>
                Enter a valid email address.
              </GlassInputError>
            </Field>

            <GlassSelect
              label="Selected Edition"
              options={editionOptions}
              value={selectedEdition.id}
              onValueChange={(next) => {
                const found = BOTTLE_EDITIONS.find((ed) => ed.id === next);
                if (found) onEditionChange(found);
              }}
              className="w-full"
            />

            {/* GlassDateReel rolling wheels */}
            <div className="space-y-2 pt-1">
              <p id="delivery-reel-label" className="text-xs font-medium tracking-[0.06em] uppercase opacity-80">
                Preferred Chilled Delivery
              </p>
              <div className="flex justify-center overflow-hidden rounded-2xl border border-black/8 bg-black/[0.03] py-2 dark:border-white/10 dark:bg-white/[0.04]">
                <GlassDateReel
                  aria-labelledby="delivery-reel-label"
                  mode="datetime"
                  minuteStep={15}
                  value={deliveryIso}
                  onValueChange={(next) => {
                    if (next) setDeliveryIso(next);
                  }}
                />
              </div>
            </div>

            <div className="space-y-2.5 pt-1">
              <Checkbox
                label="Include fluted crystal stemware (+$48)"
                checked={includeGlassware}
                onChange={onIncludeGlasswareChange}
                size="sm"
              />
              <Checkbox
                label="Include printed sommelier tasting dossier"
                checked={includeTastingNotes}
                onChange={onIncludeTastingNotesChange}
                size="sm"
              />
            </div>

            <div className="flex items-center justify-between rounded-2xl bg-black/[0.04] px-4 py-3 text-sm dark:bg-white/[0.07]">
              <span className="opacity-80">
                {cases} {cases === 1 ? 'case' : 'cases'} · {chilledDispatch ? 'Chilled courier' : 'Standard'}
              </span>
              <span className="font-display text-2xl font-medium tabular-nums">${totalUsd}</span>
            </div>

            <GlassSlideToConfirm
              size="md"
              pendingLabel="Confirming"
              successLabel="Reserved"
              errorLabel="Complete details above"
              resetAfter={2200}
              fillClassName="bg-sky-600 text-white"
              onConfirm={handleConfirmSlide}
              className="w-full"
            >
              {`Slide to reserve $${totalUsd}`}
            </GlassSlideToConfirm>
          </div>

          <GlassDialogFooter>
            <GlassDialogClose onClick={() => void handleCloseAttempt()}>
              Cancel
            </GlassDialogClose>
          </GlassDialogFooter>
        </GlassDialogContent>
      </GlassDialog>

      {/* Alert confirmation dialog when discarding unsaved reservation draft */}
      <GlassDialog alert controller={confirmDiscard.controller}>
        <GlassDialogContent>
          <GlassDialogTitle>Discard this reservation draft?</GlassDialogTitle>
          <GlassDialogDescription>
            The guest details you entered have not been confirmed and will be cleared.
          </GlassDialogDescription>
          <GlassDialogFooter>
            <GlassDialogClose>Cancel</GlassDialogClose>
            <GlassDialogClose variant="destructive" value="confirm">
              Discard Draft
            </GlassDialogClose>
          </GlassDialogFooter>
        </GlassDialogContent>
      </GlassDialog>
    </>
  );
}
