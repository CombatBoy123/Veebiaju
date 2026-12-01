/**
 * Päringuvormi valideerimine — sama loogika brauseris (LeadForm) ja serveris (api/lead.ts).
 * Veateated tulevad site.et.ts-ist parameetrina, et see moodul ei tooks kogu sisu brauseri koodi.
 */

export interface LeadInput {
  name: string;
  email: string;
  website: string;
  budget: string;
  phone: string;
}

export type LeadField = keyof LeadInput;

export interface LeadMessages {
  required: string;
  email: string;
  website: string;
  budget: string;
  phone: string;
  tooLong: string;
}

export interface LeadError {
  field: LeadField;
  message: string;
}

const LIMITS: Record<LeadField, number> = { name: 100, email: 200, website: 200, budget: 40, phone: 30 };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const WEBSITE = /^(https?:\/\/)?([\p{L}\p{N}-]+\.)+\p{L}{2,}(?:[/?#]\S*)?$/iu;
const PHONE = /^\+?[\d\s()-]{5,30}$/;

export function validateLead(input: LeadInput, messages: LeadMessages, budgetValues: readonly string[]): LeadError[] {
  const errors: LeadError[] = [];
  const add = (field: LeadField, message: string) => errors.push({ field, message });

  if (!input.name) add('name', messages.required);
  else if (input.name.length > LIMITS.name) add('name', messages.tooLong);

  if (!input.email) add('email', messages.required);
  else if (input.email.length > LIMITS.email || !EMAIL.test(input.email)) add('email', messages.email);

  if (!input.website) add('website', messages.required);
  else if (input.website.length > LIMITS.website || !WEBSITE.test(input.website)) add('website', messages.website);

  if (!input.budget || !budgetValues.includes(input.budget)) add('budget', messages.budget);

  if (input.phone && (input.phone.length > LIMITS.phone || !PHONE.test(input.phone))) add('phone', messages.phone);

  return errors;
}
