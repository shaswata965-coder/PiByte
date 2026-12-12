/* The longest each contact-form field may be. The form's inputs carry the
   same limits, and the server action (enquire.ts) refuses anything longer. */
export const LIMITS = { name: 100, email: 254, company: 120, phone: 40, service: 60, message: 4000 } as const
