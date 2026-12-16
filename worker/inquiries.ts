import { site } from '../src/config/site';

export interface InquiryEnv {
  RESEND_API_KEY?: string;
  INQUIRY_FROM?: string;
  INQUIRY_RATE_LIMIT?: { limit(options: { key: string }): Promise<{ success: boolean }> };
}

const reply = (status: number, body: object, headers: Record<string, string> = {}) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store', ...headers } });
const maxBodyBytes = 24_000;

export async function handleInquiry(request: Request, env: InquiryEnv): Promise<Response> {
  if (request.method !== 'POST') {
    return reply(405, { error: 'Method not allowed' }, { Allow: 'POST' });
  }
  const origin = request.headers.get('Origin');
  if (origin && origin !== new URL(request.url).origin) {
    return reply(403, { error: 'Invalid request origin' });
  }
  if (request.headers.get('Content-Type')?.split(';')[0].trim() !== 'application/json') {
    return reply(415, { error: 'JSON is required' });
  }
  if (!env.RESEND_API_KEY || !env.INQUIRY_FROM || !env.INQUIRY_RATE_LIMIT) {
    return reply(503, { error: 'Email service is not configured' });
  }

  try {
    const { success } = await env.INQUIRY_RATE_LIMIT.limit({
      key: `inquiry:${request.headers.get('CF-Connecting-IP') ?? 'local'}`,
    });
    if (!success)
      return reply(429, { error: 'Please wait before trying again' }, { 'Retry-After': '60' });
  } catch {
    return reply(503, { error: 'Please try again later' });
  }

  let data: unknown;
  try {
    const reader = request.body?.getReader();
    if (!reader) return reply(400, { error: 'Email and message are required' });
    const chunks: Uint8Array[] = [];
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBodyBytes) {
        await reader.cancel();
        return reply(413, { error: 'Message is too large' });
      }
      chunks.push(value);
    }
    const bytes = new Uint8Array(size);
    let offset = 0;
    for (const chunk of chunks) {
      bytes.set(chunk, offset);
      offset += chunk.byteLength;
    }
    data = JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    return reply(400, { error: 'Invalid request' });
  }

  if (!data || typeof data !== 'object' || !('email' in data) || !('message' in data)) {
    return reply(400, { error: 'Email and message are required' });
  }
  if (typeof data.email !== 'string' || typeof data.message !== 'string') {
    return reply(400, { error: 'Invalid email or message' });
  }
  const email = data.email.trim();
  const message = data.message.trim();
  if (
    email.length > 254 ||
    !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email) ||
    message.length < 1 ||
    message.length > 5000
  ) {
    return reply(400, { error: 'Enter a valid email and a message of up to 5,000 characters' });
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      signal: AbortSignal.timeout(10_000),
      body: JSON.stringify({
        from: env.INQUIRY_FROM,
        to: [site.email],
        reply_to: email,
        subject: 'New Export Inquiry — Daham Ceylon Spice',
        text: `New website inquiry\n\nCustomer email: ${email}\n\nMessage:\n${message}`,
      }),
    });
    if (!response.ok)
      return reply(502, { error: 'Could not send your inquiry. Please try again.' });
    const result: unknown = await response.json();
    if (
      !result ||
      typeof result !== 'object' ||
      !('id' in result) ||
      typeof result.id !== 'string' ||
      !result.id
    ) {
      return reply(502, { error: 'The email service did not confirm submission' });
    }
    return reply(200, { success: true });
  } catch {
    return reply(502, { error: 'Could not send your inquiry. Please try again.' });
  }
}
