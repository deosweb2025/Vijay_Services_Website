import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';

interface ContactFormProps {
  variant?: 'dark' | 'light';
}

export default function ContactForm({ variant = 'dark' }: ContactFormProps) {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const labelClass =
    variant === 'light'
      ? 'mb-1 block text-xs font-semibold text-[#14171C]'
      : 'mb-1 block text-xs font-semibold text-gray-200';

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    const form = e.currentTarget;
    const formData = new FormData(form);
    const accessKey = import.meta.env.VITE_WEB3FORMS_KEY || 'YOUR_WEB3FORMS_ACCESS_KEY';
    formData.append('access_key', accessKey);
    formData.append('subject', 'New Contact Form(LIVE) Submission - Vijay Services');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();

      if (data.success) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
        setErrorMessage(
          data.message || 'Could not submit form. Please call +91 7980529967.'
        );
      }
    } catch {
      setStatus('error');
      setErrorMessage('Network error. Please call +91 7980529967 directly.');
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded bg-emerald-900/40 p-6 text-center text-white border border-emerald-500">
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" />
        <h4 className="mt-3 text-lg font-bold">Form Submitted Successfully!</h4>
        <p className="mt-1 text-sm text-gray-200">
          Thank you! Our team will contact you shortly.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-4 rounded bg-[#4B63D6] px-4 py-2 text-xs font-bold uppercase text-white"
        >
          Submit Another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="fullName" className={labelClass}>
          Full Name *
        </label>
        <input
          id="fullName"
          name="name"
          type="text"
          required
          placeholder="Full Name"
          className="w-full rounded border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-[#4B63D6] focus:outline-none"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            placeholder="Phone"
            className="w-full rounded border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-[#4B63D6] focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
            Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="Email"
            className="w-full rounded border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-[#4B63D6] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="warranty" className={labelClass}>
            Warranty Status
          </label>
          <select
            id="warranty"
            name="warranty_status"
            className="w-full rounded border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-[#4B63D6] focus:outline-none"
          >
            <option value="">– Select –</option>
            <option value="Under Warranty">Under Warranty</option>
            <option value="Out Of Warranty">Out Of Warranty</option>
            <option value="Don't Know">Don’t Know</option>
          </select>
        </div>

        <div>
          <label htmlFor="device" className={labelClass}>
            Type of Device
          </label>
          <select
            id="device"
            name="device_type"
            className="w-full rounded border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-[#4B63D6] focus:outline-none"
          >
            <option value="">– Select –</option>
            <option value="Air Conditioner">Air Conditioner</option>
            <option value="Refrigerator">Refrigerator</option>
            <option value="Washing Machine">Washing Machine</option>
            <option value="Microwave">Microwave</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          Your Message *
        </label>
        <textarea
          id="message"
          name="message"
          rows={3}
          required
          placeholder="Your Message"
          className="w-full rounded border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-[#4B63D6] focus:outline-none"
        />
      </div>

      {status === 'error' && (
        <p className="rounded bg-red-900/50 p-2.5 text-xs text-red-200">{errorMessage}</p>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="rounded bg-[#4B63D6] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#3c52c0] disabled:opacity-60"
      >
        {status === 'submitting' ? 'Submitting...' : 'Submit Form'}
      </button>
    </form>
  );
}
