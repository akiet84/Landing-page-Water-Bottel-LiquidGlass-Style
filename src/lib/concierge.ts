export interface ReservationPayload {
  fullName: string;
  email: string;
  editionId: string;
  editionName: string;
  cases: number;
  deliveryIso: string;
  includeGlassware: boolean;
  includeTastingNotes: boolean;
  chilledDispatch: boolean;
  totalUsd: number;
}

export interface ReservationConfirmation {
  reference: string;
  estimatedDispatch: string;
  payload: ReservationPayload;
}

export interface NewsletterResult {
  email: string;
  status: 'subscribed';
}

export function submitReservation(payload: ReservationPayload): Promise<ReservationConfirmation> {
  return new Promise((resolve) => {
    window.setTimeout(() => {
      const code = Math.floor(100000 + Math.random() * 900000);
      const dispatchDate = payload.deliveryIso ? new Date(payload.deliveryIso) : new Date(Date.now() + 86400000 * 2);
      resolve({
        reference: `VL-${code}`,
        estimatedDispatch: dispatchDate.toLocaleString('en-US', {
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
        payload,
      });
    }, 950);
  });
}

export function joinPrivateAllocation(email: string): Promise<NewsletterResult> {
  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve({ email, status: 'subscribed' });
    }, 900);
  });
}

export function simulateTastingNotesExport(format: 'pdf' | 'csv'): Promise<string> {
  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve(
        format === 'pdf'
          ? 'VALERON-2026-Mineral-Certificate.pdf prepared'
          : 'VALERON-2026-Composition-Table.csv prepared',
      );
    }, 650);
  });
}
