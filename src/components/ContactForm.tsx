import { useId, useState, type FormEvent } from 'react';
import { CheckCircle2, ExternalLink, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';

interface ContactFormProps {
  variant?: 'dark' | 'light';
  defaultDevice?: string;
  contextLabel?: string;
}

const DEVICE_OPTIONS = [
  'Air Conditioner',
  'Refrigerator / Fridge',
  'Washing Machine',
  'Microwave Oven',
  'Geyser / Water Heater',
  'LED / LCD / Smart TV',
  'Other Home Appliance',
];

export default function ContactForm({
  variant = 'dark',
  defaultDevice = '',
  contextLabel,
}: ContactFormProps) {
  const uid = useId();
  const [status, setStatus] = useState<'idle' | 'success'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [whatsappLink, setWhatsappLink] = useState('');
  const [selectedDevice, setSelectedDevice] = useState(defaultDevice);

  const labelClass =
    variant === 'light'
      ? 'mb-1 block text-xs font-semibold text-[#14171C]'
      : 'mb-1 block text-xs font-semibold text-gray-200';

  const inputClass =
    'w-full rounded border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#4B63D6] focus:outline-none focus:ring-1 focus:ring-[#4B63D6]';

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage('');

    const form = e.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get('name') ?? '').trim();
    const phone = String(formData.get('phone') ?? '').trim();
    const area = String(formData.get('area') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim();
    const warranty = String(formData.get('warranty_status') ?? '').trim();
    const device = String(formData.get('device_type') ?? '').trim();
    const message = String(formData.get('message') ?? '').trim();

    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      setErrorMessage('Please enter a valid 10-digit mobile number so we can reach you.');
      return;
    }

    const lines = [
      `*New Service Booking – ${BUSINESS_INFO.name} (Kolkata)*`,
      contextLabel ? `*Source:* ${contextLabel}` : '',
      `*Full Name:* ${name}`,
      `*Phone:* ${phone}`,
      area ? `*Area in Kolkata:* ${area}` : '',
      email ? `*Email:* ${email}` : '',
      device ? `*Appliance Type:* ${device}` : '',
      warranty ? `*Warranty Status:* ${warranty}` : '',
      `*Issue / Message:* ${message}`,
    ].filter(Boolean);

    const url = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;

    setWhatsappLink(url);
    setStatus('success');
    form.reset();
    setSelectedDevice(defaultDevice);

    window.open(url, '_blank', 'noopener,noreferrer');
  }

  if (status === 'success') {
    const boxClass =
      variant === 'light'
        ? 'rounded-lg border border-emerald-300 bg-emerald-50 p-6 text-center text-[#14171C]'
        : 'rounded-lg border border-emerald-500 bg-emerald-900/40 p-6 text-center text-white';

    const subtextClass = variant === 'light' ? 'mt-1.5 text-sm text-gray-700' : 'mt-1.5 text-sm text-gray-200';

    return (
      <div className={boxClass}>
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-500" />
        <h4 className="mt-3 text-lg font-bold">Ready to Send on WhatsApp!</h4>
        <p className={subtextClass}>
          Your repair details have been formatted for WhatsApp. Click below if WhatsApp did not open
          automatically, or call us directly for urgent dispatch in Kolkata.
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded bg-[#25D366] px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-[#111111] shadow transition hover:bg-[#1ebe5d]"
          >
            <MessageCircle className="h-4 w-4" />
            Open WhatsApp Chat
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <a
            href={BUSINESS_INFO.phoneHref}
            className="inline-flex items-center gap-2 rounded bg-[#4B63D6] px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-white shadow transition hover:bg-[#3c52c0]"
          >
            <Phone className="h-4 w-4" />
            Call {BUSINESS_INFO.phone}
          </a>
        </div>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-4 text-xs font-semibold underline opacity-80 hover:opacity-100"
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-left">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-name`} className={labelClass}>
            Full Name *
          </label>
          <input
            id={`${uid}-name`}
            name="name"
            type="text"
            required
            placeholder="Your Full Name"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor={`${uid}-phone`} className={labelClass}>
            Mobile Number *
          </label>
          <input
            id={`${uid}-phone`}
            name="phone"
            type="tel"
            required
            placeholder="e.g. 98300 00000"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-area`} className={labelClass}>
            Area / Locality in Kolkata *
          </label>
          <input
            id={`${uid}-area`}
            name="area"
            type="text"
            required
            placeholder="e.g. Garia, Jadavpur, Salt Lake"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor={`${uid}-email`} className={labelClass}>
            Email (Optional)
          </label>
          <input
            id={`${uid}-email`}
            name="email"
            type="email"
            placeholder="you@example.com"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-warranty`} className={labelClass}>
            Warranty Status
          </label>
          <select id={`${uid}-warranty`} name="warranty_status" className={inputClass}>
            <option value="">– Select –</option>
            <option value="Out Of Warranty">Out Of Warranty</option>
            <option value="Under Warranty">Under Warranty</option>
            <option value="Don't Know">Don’t Know</option>
          </select>
        </div>

        <div>
          <label htmlFor={`${uid}-device`} className={labelClass}>
            Type of Appliance *
          </label>
          <select
            id={`${uid}-device`}
            name="device_type"
            required
            value={selectedDevice}
            onChange={(e) => setSelectedDevice(e.target.value)}
            className={inputClass}
          >
            <option value="">– Select Appliance –</option>
            {DEVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor={`${uid}-message`} className={labelClass}>
          Appliance Brand &amp; Issue Details *
        </label>
        <textarea
          id={`${uid}-message`}
          name="message"
          rows={3}
          required
          placeholder="Describe the brand and issue (e.g. LG Front Load not draining water)"
          className={inputClass}
        />
      </div>

      {errorMessage && (
        <p className="rounded bg-red-600/90 p-2.5 text-xs font-medium text-white">{errorMessage}</p>
      )}

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded bg-[#25D366] px-6 py-3 text-sm font-bold text-[#111111] shadow transition hover:bg-[#1ebe5d] sm:w-auto"
      >
        <MessageCircle className="h-4 w-4" />
        Send Booking via WhatsApp
      </button>
    </form>
  );
}
