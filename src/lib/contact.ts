export type ContactFormValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export type ContactValidationErrors = Partial<Record<keyof ContactFormValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(
  values: ContactFormValues
): ContactValidationErrors {
  const errors: ContactValidationErrors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  }

  if (!values.email.trim() || !EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = "Please provide a brief subject.";
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = "Please include a short message (at least 10 characters).";
  }

  return errors;
}

export function buildMailtoHref(
  recipientEmail: string,
  values: ContactFormValues
): string {
  const subject = encodeURIComponent(
    values.subject.trim() || "Portfolio Inquiry"
  );
  const body = encodeURIComponent(
    `Name: ${values.name.trim()}\nReply Email: ${values.email.trim()}\n\n${values.message.trim()}`
  );

  return `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
}
