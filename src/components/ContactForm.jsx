import { useEffect, useRef, useState } from 'react';
import { m } from 'framer-motion';
import { AlertCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { emptyContact, validateContact } from './validateContact';
import { projectTypes } from '../data/projects';

function Field({ name, label, error, className = '', children }) {
  return (
    <div className={className}>
      <label htmlFor={`contact-${name}`} className="mb-2 block text-sm font-bold text-navy-950">{label}</label>
      {children({
        id: `contact-${name}`,
        name,
        required: true,
        'aria-invalid': Boolean(error),
        'aria-describedby': error ? `contact-${name}-error` : undefined,
      })}
      {error && (
        <p id={`contact-${name}-error`} className="mt-2 flex items-start gap-2 text-sm font-semibold text-red-700">
          <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

/**
 * Front-end only. Nothing is sent or stored, and the success screen says so.
 * To go live, call your form service where `setSent(true)` is.
 */
export default function ContactForm({ preset }) {
  const [values, setValues] = useState(emptyContact);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [appliedPreset, setAppliedPreset] = useState(null);
  const formRef = useRef(null);
  const successRef = useRef(null);

  // "Discuss a similar project" preselects the project type.
  if (preset && preset !== appliedPreset) {
    setAppliedPreset(preset);
    setValues((current) => ({ ...current, projectType: preset.type }));
    setErrors((current) => ({ ...current, projectType: undefined }));
    setSent(false);
  }

  useEffect(() => {
    if (sent) successRef.current?.focus({ preventScroll: true });
  }, [sent]);

  const onChange = (event) => {
    const { name, value } = event.target;
    const next = { ...values, [name]: value };
    setValues(next);
    // Once a field has an error, clear it as soon as it becomes valid.
    if (errors[name]) setErrors({ ...errors, [name]: validateContact(next)[name] });
  };

  const onSubmit = (event) => {
    event.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    const first = Object.keys(emptyContact).find((key) => found[key]);
    if (first) {
      formRef.current.elements[first].focus();
      return;
    }
    setSent(true);
  };

  if (sent) {
    return (
      <m.div ref={successRef} tabIndex={-1} role="status" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex min-h-[28rem] flex-col items-start justify-center">
        <CheckCircle2 aria-hidden="true" strokeWidth={1.25} className="size-16 text-emerald-700" />
        <h3 className="display-wide mt-6 text-2xl font-bold sm:text-3xl">Thank you, {values.name.trim().split(/\s+/)[0]}.</h3>
        <p className="mt-4 max-w-md leading-relaxed">
          Your details passed all checks. <strong className="text-navy-950">This is a demonstration website, so your message was not sent or stored.</strong> On a live site, it would now reach the company&rsquo;s team.
        </p>
        <button type="button" className="btn btn-navy mt-8" onClick={() => { setValues(emptyContact); setSent(false); }}>
          Send Another Message <ArrowRight aria-hidden="true" />
        </button>
      </m.div>
    );
  }

  const bind = (name) => ({ value: values[name], onChange, className: 'field' });

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} aria-label="Project enquiry" className="grid gap-5 sm:grid-cols-2">
      <Field name="name" label="Full name" error={errors.name} className="sm:col-span-2">
        {(props) => <input {...props} {...bind('name')} type="text" autoComplete="name" maxLength={80} />}
      </Field>
      <Field name="email" label="Email address" error={errors.email}>
        {(props) => <input {...props} {...bind('email')} type="email" autoComplete="email" maxLength={120} />}
      </Field>
      <Field name="phone" label="Phone number" error={errors.phone}>
        {(props) => <input {...props} {...bind('phone')} type="tel" autoComplete="tel" maxLength={24} />}
      </Field>
      <Field name="projectType" label="Project type" error={errors.projectType} className="sm:col-span-2">
        {(props) => (
          <select {...props} {...bind('projectType')}>
            <option value="">Select a project type</option>
            {projectTypes.map((type) => <option key={type}>{type}</option>)}
          </select>
        )}
      </Field>
      <Field name="message" label="Message" error={errors.message} className="sm:col-span-2">
        {(props) => <textarea {...props} {...bind('message')} rows={5} maxLength={2000} placeholder="Tell us about the location, scale and timeline of your project." className="field resize-y" />}
      </Field>
      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-gold w-full sm:w-auto">
          Send Message <ArrowRight aria-hidden="true" />
        </button>
        <p className="mt-4 text-sm">Demonstration form: nothing you enter is sent or stored.</p>
      </div>
    </form>
  );
}
