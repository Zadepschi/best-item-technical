
import { useForm, ValidationError } from '@formspree/react';

import {
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Clock,
  CheckCircle2,
} from 'lucide-react';

import styles from './ContactPage.module.scss';

export function ContactPage() {
  const [state, handleSubmit] = useForm('meakkrqd');

  if (state.succeeded) {
    return (
      <main className={styles.contactPage}>
        <div className={styles.success}>
          <CheckCircle2 size={54} />

          <h1>Thank you for reaching out!</h1>

          <p>
            Your message has been sent successfully.
            Our team will get back to you soon.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.contactPage}>
      <div className={styles.container}>
        {/* Contact Form */}
        <section className={styles.formSection}>
          <span className={styles.eyebrow}>
            CONTACT
          </span>

          <h1>
            Let's talk about
            <br />
            <span>your project.</span>
          </h1>

          <p className={styles.description}>
            Tell us what you're looking for.
            Whether you need a quote, technical assistance,
            or have a question, we're here to help.
          </p>

          <form
            onSubmit={handleSubmit}
            className={styles.form}
          >
            {/* Full Name */}
            <div className={styles.field}>
              <label htmlFor="name">
                Full name *
              </label>

              <input
                id="name"
                type="text"
                name="name"
                placeholder="Your name"
                autoComplete="name"
                required
              />

              <ValidationError
                prefix="Name"
                field="name"
                errors={state.errors}
              />
            </div>

            {/* Email */}
            <div className={styles.field}>
              <label htmlFor="email">
                Work email *
              </label>

              <input
                id="email"
                type="email"
                name="email"
                placeholder="you@company.com"
                autoComplete="email"
                required
              />

              <ValidationError
                prefix="Email"
                field="email"
                errors={state.errors}
              />
            </div>

            {/* Phone */}
            <div className={styles.field}>
              <label htmlFor="phone">
                Phone (optional)
              </label>

              <input
                id="phone"
                type="tel"
                name="phone"
                placeholder="+1 (___) ___-____"
                autoComplete="tel"
              />
            </div>

            {/* Company */}
            <div className={styles.field}>
              <label htmlFor="company">
                Company (optional)
              </label>

              <input
                id="company"
                type="text"
                name="company"
                placeholder="Company name"
                autoComplete="organization"
              />
            </div>

            {/* Inquiry Type */}
            <div className={styles.field}>
              <label htmlFor="inquiryType">
                How can we help? *
              </label>

              <select
                id="inquiryType"
                name="inquiryType"
                defaultValue="Request a quote"
                required
              >
                <option value="Request a quote">
                  Request a quote
                </option>

                <option value="Product inquiry">
                  Product inquiry
                </option>

                <option value="Technical support">
                  Technical support
                </option>

                <option value="Existing order">
                  Existing order
                </option>

                <option value="Partnership">
                  Partnership inquiry
                </option>

                <option value="Other">
                  Other
                </option>
              </select>
            </div>

            {/* Subject */}
            <div className={styles.field}>
              <label htmlFor="subject">
                Subject (optional)
              </label>

              <input
                id="subject"
                type="text"
                name="subject"
                placeholder="What is your inquiry about?"
              />
            </div>

            {/* Message */}
            <div className={styles.field}>
              <label htmlFor="message">
                Your message *
              </label>

              <textarea
                id="message"
                name="message"
                rows={6}
                placeholder="Tell us a little more about what you need..."
                required
              />

              <ValidationError
                prefix="Message"
                field="message"
                errors={state.errors}
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className={styles.submitButton}
              disabled={state.submitting}
            >
              {state.submitting
                ? 'Sending...'
                : 'Send message'}

              <ArrowRight size={18} />
            </button>

            <p className={styles.formNote}>
              By submitting this form, you agree to be
              contacted regarding your inquiry.
            </p>
          </form>
        </section>

        {/* Contact Information */}
        <aside className={styles.infoSection}>
          <div className={styles.infoContent}>
            <span className={styles.infoEyebrow}>
              GET IN TOUCH
            </span>

            <h2>
              We're ready
              <br />
              to help.
            </h2>

            <p>
              Have a question or need assistance?
              Send us a message and tell us what you're
              looking for.
            </p>

            <div className={styles.infoDivider} />

            {/* Phone */}
            <div className={styles.infoItem}>
              <div className={styles.infoIcon}>
                <Phone size={20} />
              </div>

              <div>
                <h3>Phone</h3>
                <p>+1 (615) 555-5555</p>
                <span>Temporary display number</span>
              </div>
            </div>

            {/* Email */}
            <div className={styles.infoItem}>
              <div className={styles.infoIcon}>
                <Mail size={20} />
              </div>

              <div>
                <h3>Email</h3>
                <p>Contact us through the form.</p>
              </div>
            </div>

            {/* Headquarters */}
            <div className={styles.infoItem}>
              <div className={styles.infoIcon}>
                <MapPin size={20} />
              </div>

              <div>
                <h3>Headquarters</h3>
                <p>New York, USA</p>
                <span>Temporary location for layout purposes</span>
              </div>
            </div>

            {/* Response Time */}
            <div className={styles.infoItem}>
              <div className={styles.infoIcon}>
                <Clock size={20} />
              </div>

              <div>
                <h3>Response time</h3>
                <p>Our team will review your inquiry.</p>
              </div>
            </div>
          </div>

          <div className={styles.infoDecoration}>
            <span>BIT</span>
          </div>
        </aside>
      </div>
    </main>
  );
}
