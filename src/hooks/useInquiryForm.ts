import { useEffect, useRef, useState, type FormEvent } from 'react';
import { submitInquiry } from '../services/inquiries';

type Status = 'idle' | 'submitting' | 'success' | 'error';

export function useInquiryForm() {
  const [status, setStatus] = useState<Status>('idle');
  const request = useRef<AbortController | null>(null);

  useEffect(
    () => () => {
      request.current?.abort();
    },
    [],
  );
  useEffect(() => {
    if (status !== 'success') return;
    const timer = window.setTimeout(() => setStatus('idle'), 5000);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (request.current) return;
    const form = event.currentTarget;
    const values = new FormData(form);
    const controller = new AbortController();
    request.current = controller;
    setStatus('submitting');
    let timedOut = false;
    const timeout = window.setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, 15000);
    try {
      await submitInquiry(
        { email: String(values.get('email') ?? ''), message: String(values.get('message') ?? '') },
        controller.signal,
      );
      if (!controller.signal.aborted) {
        form.reset();
        setStatus('success');
      }
    } catch {
      if (!controller.signal.aborted || timedOut) setStatus('error');
    } finally {
      window.clearTimeout(timeout);
      request.current = null;
    }
  }

  return { status, onSubmit };
}
