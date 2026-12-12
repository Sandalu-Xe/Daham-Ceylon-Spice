import { site } from '../config/site';

export interface Inquiry {
  email: string;
  message: string;
}

/** Submit only on an explicit form action. Callers own cancellation. */
export async function submitInquiry(inquiry: Inquiry, signal?: AbortSignal): Promise<void> {
  const email = inquiry.email.trim();
  const message = inquiry.message.trim();
  if (!email || !message) throw new Error('Email and message are required.');

  const response = await fetch(`https://formsubmit.co/ajax/${site.email}`, {
    method: 'POST',
    signal,
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      email,
      message,
      _subject: 'New Export Inquiry from Daham Ceylon Spice Website',
    }),
  });
  if (!response.ok) throw new Error('The inquiry service is unavailable.');
  const result: unknown = await response.json();
  if (
    !result ||
    typeof result !== 'object' ||
    !('success' in result) ||
    (result.success !== true && result.success !== 'true')
  ) {
    throw new Error('The inquiry service did not confirm submission.');
  }
}
