export interface LeadRequest {
  readonly intent: 'contact' | 'visit';
  readonly email: string;
  readonly consent: true;
}

type InvalidLead = { status: 'invalid'; field: keyof LeadRequest | 'request' };
type Validation = { status: 'valid'; request: LeadRequest } | InvalidLead;

export function validateLead(input: unknown): Validation {
  if (typeof input !== 'object' || input === null || Array.isArray(input)) {
    return { status: 'invalid', field: 'request' };
  }

  // Read only the three own data properties, without invoking form object getters.
  const intent: unknown = Object.getOwnPropertyDescriptor(input, 'intent')?.value;
  if (intent !== 'contact' && intent !== 'visit') {
    return { status: 'invalid', field: 'intent' };
  }

  const rawEmail: unknown = Object.getOwnPropertyDescriptor(input, 'email')?.value;
  if (typeof rawEmail !== 'string' || rawEmail.length > 254) {
    return { status: 'invalid', field: 'email' };
  }
  const email = rawEmail.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/u.test(email) ||
      Array.from(email).some(char => char.charCodeAt(0) < 32 || char.charCodeAt(0) === 127)) {
    return { status: 'invalid', field: 'email' };
  }

  if (Object.getOwnPropertyDescriptor(input, 'consent')?.value !== true) {
    return { status: 'invalid', field: 'consent' };
  }
  return { status: 'valid', request: { intent, email, consent: true } };
}

export type DeliveryResult =
  | { status: 'mock' }
  | { status: 'delivered' };

export interface LeadRepository {
  deliver(request: LeadRequest): Promise<DeliveryResult>;
}

export const mockLeadRepository: LeadRepository = {
  async deliver() {
    return { status: 'mock' };
  },
};

export type SubmissionResult = InvalidLead | DeliveryResult
  | { status: 'unconfigured' }
  | { status: 'delivery_failed' };

export async function submitLead(input: unknown, repository?: LeadRepository): Promise<SubmissionResult> {
  const validation = validateLead(input);
  if (validation.status === 'invalid') return validation;
  if (!repository) return { status: 'unconfigured' };

  try {
    const { status } = await repository.deliver(validation.request);
    if (status === 'mock' || status === 'delivered') return { status };
  } catch {
    // Adapter exceptions may contain contact details.
  }
  return { status: 'delivery_failed' };
}
