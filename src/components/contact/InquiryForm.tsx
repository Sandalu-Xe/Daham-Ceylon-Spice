import { useId } from 'react';
import { motion } from 'motion/react';
import { useInquiryForm } from '../../hooks/useInquiryForm';

export default function InquiryForm() {
  const { status, onSubmit } = useInquiryForm();
  const id = useId();
  const submitting = status === 'submitting';

  if (status === 'success')
    return (
      <motion.div
        role="status"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-green-50 border border-green-200 text-green-800 rounded-xl p-6 text-center"
      >
        <h4 className="text-xl font-serif font-bold mb-2">Inquiry Sent Successfully!</h4>
        <p className="text-sm">
          Thank you for reaching out. Our export relations team will get back to you within 24
          hours.
        </p>
      </motion.div>
    );

  return (
    <form className="space-y-6" onSubmit={onSubmit} aria-busy={submitting}>
      <div>
        <label className="sr-only" htmlFor={`${id}-email`}>
          Your email address
        </label>
        <input
          id={`${id}-email`}
          type="email"
          maxLength={254}
          name="email"
          autoComplete="email"
          placeholder="Your Email Address"
          className="w-full bg-transparent border-b border-brand-dark/20 py-3 text-brand-dark focus:border-brand-gold outline-none transition-colors"
          required
          disabled={submitting}
        />
      </div>
      <div>
        <label className="sr-only" htmlFor={`${id}-message`}>
          Tell us about your requirements
        </label>
        <textarea
          id={`${id}-message`}
          name="message"
          placeholder="Tell us about your requirements"
          rows={4}
          maxLength={5000}
          className="w-full bg-transparent border-b border-brand-dark/20 py-3 text-brand-dark focus:border-brand-gold outline-none transition-colors"
          required
          disabled={submitting}
        />
      </div>
      {status === 'error' && (
        <p role="alert" className="text-red-600 text-sm">
          Something went wrong. Please try again or email us directly.
        </p>
      )}
      <motion.button
        type="submit"
        disabled={submitting}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full py-4 bg-brand-gold text-brand-dark font-bold uppercase tracking-widest hover:bg-brand-mustard transition-colors rounded-full disabled:opacity-70 flex justify-center items-center"
      >
        {submitting ? (
          <>
            <span
              aria-hidden="true"
              className="w-5 h-5 border-2 border-brand-dark border-t-transparent rounded-full animate-spin"
            />
            <span className="sr-only">Sending inquiry</span>
          </>
        ) : (
          'Submit Export Request'
        )}
      </motion.button>
    </form>
  );
}
