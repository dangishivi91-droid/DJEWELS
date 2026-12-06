import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const services = [
  {
    number: "01",
    title: "Service One",
    description:
      "Describe this service in a few clear sentences. Explain what it includes and how it helps your customers.",
    tag: "Plan and support",
  },
  {
    number: "02",
    title: "Service Two",
    description:
      "Add the details of your second service here, including the main outcome a customer can expect.",
    tag: "Expert guidance",
  },
  {
    number: "03",
    title: "Service Three",
    description:
      "Use this card to introduce another service and tell visitors how they can get started.",
    tag: "Made for you",
  },
];

function Services() {
  return (
    <>
      <style>{`
        .services-page {
          color: #0f172a;
          font-family: Arial, Helvetica, sans-serif;
        }

        .services-hero {
          padding: 70px 20px 62px;
          background: linear-gradient(135deg, #eff6ff 0%, #f8fafc 60%, #eef2ff 100%);
          text-align: center;
        }

        .services-hero__eyebrow {
          margin: 0 0 12px;
          color: #1d4ed8;
          font-size: 0.85rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .services-hero__title {
          margin: 0;
          color: #172554;
          font-size: clamp(2.2rem, 5vw, 3.5rem);
          letter-spacing: -0.05em;
        }

        .services-hero__text {
          max-width: 620px;
          margin: 16px auto 0;
          color: #475569;
          font-size: 1.05rem;
          line-height: 1.7;
        }

        .services-content {
          width: min(1120px, calc(100% - 40px));
          margin: 0 auto;
          padding: 64px 0 82px;
        }

        .services-content__grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
        }

        .service-card {
          display: flex;
          min-height: 300px;
          flex-direction: column;
          box-sizing: border-box;
          padding: 26px;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          background: #ffffff;
          box-shadow: 0 10px 28px rgba(15, 23, 42, 0.05);
        }

        .service-card__top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 27px;
        }

        .service-card__number {
          display: grid;
          width: 48px;
          height: 48px;
          place-items: center;
          border-radius: 13px;
          background: #eff6ff;
          color: #1d4ed8;
          font-weight: 750;
        }

        .service-card__tag {
          color: #64748b;
          font-size: 0.78rem;
          font-weight: 700;
          text-align: right;
        }

        .service-card__title {
          margin: 0 0 11px;
          color: #172554;
          font-size: 1.35rem;
        }

        .service-card__description {
          margin: 0 0 22px;
          color: #64748b;
          line-height: 1.65;
        }

        .service-card__link {
          display: inline-flex;
          min-height: 42px;
          align-items: center;
          justify-content: center;
          margin-top: auto;
          padding: 0 14px;
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          color: #1d4ed8;
          font-size: 0.92rem;
          font-weight: 700;
          text-decoration: none;
          transition: background-color 150ms ease, border-color 150ms ease;
        }

        .service-card__link:hover {
          border-color: #93c5fd;
          background: #eff6ff;
        }

        .services-cta {
          margin-top: 42px;
          padding: 30px;
          border-radius: 14px;
          background: #172554;
          text-align: center;
        }

        .services-cta__title {
          margin: 0 0 9px;
          color: #ffffff;
          font-size: 1.45rem;
        }

        .services-cta__text {
          margin: 0 0 19px;
          color: #cbd5e1;
          line-height: 1.6;
        }

        .services-cta__link {
          display: inline-flex;
          min-height: 44px;
          align-items: center;
          justify-content: center;
          padding: 0 17px;
          border-radius: 8px;
          background: #ffffff;
          color: #172554;
          font-weight: 700;
          text-decoration: none;
        }

        .services-cta__link:hover {
          background: #eff6ff;
        }

        @media (max-width: 800px) {
          .services-content__grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 560px) {
          .services-hero {
            padding: 52px 16px 46px;
          }

          .services-content {
            width: calc(100% - 32px);
            padding: 42px 0 56px;
          }

          .services-content__grid {
            grid-template-columns: 1fr;
          }

          .service-card {
            min-height: 270px;
          }

          .services-cta {
            padding: 25px 18px;
          }
        }
      `}</style>

      <div className="services-page">
        <Navbar />
        <main>
          <header className="services-hero">
            <p className="services-hero__eyebrow">How we can help</p>
            <h1 className="services-hero__title">Our Services</h1>
            <p className="services-hero__text">
              Explore what we offer. Replace the sample descriptions below with
              details about your own services.
            </p>
          </header>

          <section className="services-content" aria-label="Services list">
            <div className="services-content__grid">
              {services.map((service) => (
                <article className="service-card" key={service.number}>
                  <div className="service-card__top">
                    <span className="service-card__number" aria-hidden="true">
                      {service.number}
                    </span>
                    <span className="service-card__tag">{service.tag}</span>
                  </div>
                  <h2 className="service-card__title">{service.title}</h2>
                  <p className="service-card__description">
                    {service.description}
                  </p>
                  <Link className="service-card__link" to="/contact">
                    Ask about this service
                  </Link>
                </article>
              ))}
            </div>

            <div className="services-cta">
              <h2 className="services-cta__title">Want to work with us?</h2>
              <p className="services-cta__text">
                Tell us what you need and we can discuss the next steps.
              </p>
              <Link className="services-cta__link" to="/contact">
                Get in touch
              </Link>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}

export default Services;
