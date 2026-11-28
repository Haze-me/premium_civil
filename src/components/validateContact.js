export const emptyContact = { name: '', email: '', phone: '', projectType: '', message: '' };

export const MIN_MESSAGE = 20;

export function validateContact(values) {
  const errors = {};
  const digits = values.phone.replace(/\D/g, '');

  if (values.name.trim().length < 2) errors.name = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address, like name@company.com.';
  }
  if (!/^\+?[\d\s().-]+$/.test(values.phone.trim()) || digits.length < 7 || digits.length > 15) {
    errors.phone = 'Please enter a valid phone number.';
  }
  if (!values.projectType) errors.projectType = 'Please choose a project type.';
  if (values.message.trim().length < MIN_MESSAGE) {
    errors.message = `Please tell us a little more (at least ${MIN_MESSAGE} characters).`;
  }
  return errors;
}
