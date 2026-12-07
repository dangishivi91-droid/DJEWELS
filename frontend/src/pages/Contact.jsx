import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const API_URL = "http://127.0.0.1:8000/api/contact/";

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [dataMessage, setDataMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setIsLoading(true);

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.error || "Message bhejwane mein samasya aayi.");
      }

      setDataMessage(data.message || "Aapka message bhej diya gaya hai.");
      setSubmitted(true);
      event.currentTarget.reset();
    } catch (requestError) {
      setError(requestError.message || "Backend se connect nahi ho pa raha.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <style>{`
        .contact-page {
          color: #0f172a;
          font-family: Arial, Helvetica, sans-serif;
        }

        .contact-hero {
          padding: 64px 20px 52px;
          background: linear-gradient(135deg, #eff6ff 0%, #f8fafc 60%, #eef2ff 100%);
          text-align: center;
        }

        .contact-hero__eyebrow {
          margin: 0 0 12px;
          color: #1d4ed8;
          font-size: 0.85rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .contact-hero__title {
          margin: 0;
          color: #172554;
          font-size: clamp(2.2rem, 5vw, 3.5rem);
          letter-spacing: -0.05em;
        }

        .contact-hero__text {
          max-width: 600px;
          margin: 16px auto 0;
          color: #475569;
          font-size: 1.05rem;
          line-height: 1.7;
        }

        .contact-content {
          display: grid;
          width: min(1020px, calc(100% - 40px));
          grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
          gap: 36px;
          margin: 0 auto;
          padding: 62px 0 78px;
        }

        .contact-info {
          padding: 10px 0;
        }

        .contact-info__title {
          margin: 0 0 12px;
          color: #172554;
          font-size: 1.6rem;
          letter-spacing: -0.035em;
        }

        .contact-info__text {
          margin: 0;
          color: #64748b;
          line-height: 1.75;
        }

        .contact-form-card {
          padding: 30px;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          background: #ffffff;
          box-shadow: 0 12px 32px rgba(15, 23, 42, 0.06);
        }

        .contact-form {
          display: grid;
          gap: 17px;
        }

        .contact-form__field {
          display: grid;
          gap: 7px;
        }

        .contact-form__label {
          color: #334155;
          font-size: 0.9rem;
          font-weight: 650;
        }

        .contact-form__input,
        .contact-form__textarea {
          width: 100%;
          box-sizing: border-box;
          padding: 11px 12px;
          border: 1px solid #cbd5e1;
          border-radius: 9px;
          outline: none;
          background: #ffffff;
          color: #0f172a;
          font: inherit;
        }

        .contact-form__input {
          min-height: 46px;
        }

        .contact-form__textarea {
          min-height: 140px;
          resize: vertical;
          line-height: 1.5;
        }

        .contact-form__input:focus,
        .contact-form__textarea:focus {
          border-color: #2563eb;
          box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.14);
        }

        .contact-form__submit {
          min-height: 48px;
          margin-top: 2px;
          border: 0;
          border-radius: 9px;
          background: #1d4ed8;
          color: #ffffff;
          cursor: pointer;
          font: inherit;
          font-weight: 700;
          transition: background-color 150ms ease, transform 150ms ease;
        }

        .contact-form__submit:hover {
          transform: translateY(-1px);
          background: #1e40af;
        }

        .contact-form__success {
          margin: 0 0 18px;
          padding: 12px 14px;
          border: 1px solid #86efac;
          border-radius: 9px;
          background: #f0fdf4;
          color: #166534;
          font-size: 0.92rem;
          line-height: 1.5;
        }

        .contact-form__note {
          margin: 14px 0 0;
          color: #64748b;
          font-size: 0.82rem;
          line-height: 1.5;
        }

        @media (max-width: 720px) {
          .contact-content {
            width: calc(100% - 32px);
            grid-template-columns: 1fr;
            gap: 24px;
            padding: 42px 0 56px;
          }

          .contact-form-card {
            padding: 24px 20px;
          }
        }

        @media (max-width: 480px) {
          .contact-hero {
            padding: 48px 16px 42px;
          }
        }
      `}</style>

      <div className="contact-page">
        <Navbar />
        <main>
          <header className="contact-hero">
            <p className="contact-hero__eyebrow">We are here to help</p>
            <h1 className="contact-hero__title">Contact Us</h1>
            <p className="contact-hero__text">
              Send us a message using the form below. Add your business contact
              details here if you would like visitors to reach you another way.
            </p>
          </header>

          <section className="contact-content" aria-label="Contact information and form">
            <div className="contact-info">
              <h2 className="contact-info__title">Let’s start a conversation</h2>
              <p className="contact-info__text">
                Tell us what you need help with or ask us a question. We will be
                happy to hear from you.
              </p>
            </div>

            <div className="contact-form-card">
              {error && (
                <p className="contact-form__error" role="alert" style={{ color: "#b91c1c" }}>
                  {error}
                </p>
              )}
              {submitted && (
                <p className="contact-form__success" role="status">
                  {dataMessage || "Aapka message bhej diya gaya hai. Hum jaldi se aap se sampark karenge."}
                </p>
              )}

              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="contact-form__field">
                  <label className="contact-form__label" htmlFor="contact-name">
                    Name
                  </label>
                  <input
                    className="contact-form__input"
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    required
                    disabled={isLoading}
                  />
                </div>

                <div className="contact-form__field">
                  <label className="contact-form__label" htmlFor="contact-email">
                    Email address
                  </label>
                  <input
                    className="contact-form__input"
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    required
                    disabled={isLoading}
                  />
                </div>

                <div className="contact-form__field">
                  <label className="contact-form__label" htmlFor="contact-message">
                    Message
                  </label>
                  <textarea
                    className="contact-form__textarea"
                    id="contact-message"
                    name="message"
                    placeholder="How can we help?"
                    required
                    disabled={isLoading}
                  />
                </div>

                <button
                  className="contact-form__submit"
                  type="submit"
                  disabled={isLoading}
                >
                  {isLoading ? "Sending..." : "Send message"}
                </button>
              </form>
              {!submitted && (
                <p className="contact-form__note">
                  Your form sends a message to the backend when you click Send.
                </p>
              )}
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}

export default Contact;
