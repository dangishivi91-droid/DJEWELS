import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const highlights = [
  {
    title: "Our products",
    description: "Explore the products we offer and find what works for you.",
    to: "/products",
    linkLabel: "View products",
  },
  {
    title: "Our services",
    description: "Learn how our services can help you reach your goals.",
    to: "/services",
    linkLabel: "Explore services",
  },
  {
    title: "Get in touch",
    description: "Have a question? We would be happy to hear from you.",
    to: "/contact",
    linkLabel: "Contact us",
  },
];

function Home() {
  return (
    <>
      <style>{`
        .home-page {
          color: #0f172a;
          font-family: Arial, Helvetica, sans-serif;
        }

        .home-hero {
          overflow: hidden;
          background: linear-gradient(135deg, #eff6ff 0%, #f8fafc 58%, #eef2ff 100%);
        }

        .home-hero__inner {
          width: min(1120px, calc(100% - 40px));
          min-height: 430px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          padding: 64px 0;
          box-sizing: border-box;
        }

        .home-hero__content {
          max-width: 680px;
        }

        .home-hero__eyebrow {
          display: inline-block;
          margin: 0 0 16px;
          padding: 7px 11px;
          border: 1px solid #bfdbfe;
          border-radius: 999px;
          background: #ffffff;
          color: #1d4ed8;
          font-size: 0.82rem;
          font-weight: 700;
        }

        .home-hero__title {
          margin: 0;
          color: #172554;
          font-size: clamp(2.4rem, 6vw, 4.5rem);
          letter-spacing: -0.055em;
          line-height: 1.05;
        }

        .home-hero__text {
          max-width: 590px;
          margin: 20px 0 26px;
          color: #475569;
          font-size: 1.1rem;
          line-height: 1.7;
        }

        .home-hero__actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }

        .home-button {
          display: inline-flex;
          min-height: 46px;
          align-items: center;
          justify-content: center;
          box-sizing: border-box;
          padding: 0 18px;
          border: 1px solid #1d4ed8;
          border-radius: 9px;
          background: #1d4ed8;
          color: #ffffff;
          font-weight: 700;
          text-decoration: none;
          transition: background-color 150ms ease, transform 150ms ease;
        }

        .home-button:hover {
          transform: translateY(-1px);
          background: #1e40af;
        }

        .home-button--secondary {
          border-color: #cbd5e1;
          background: #ffffff;
          color: #172554;
        }

        .home-button--secondary:hover {
          background: #f8fafc;
        }

        .home-highlights {
          width: min(1120px, calc(100% - 40px));
          margin: 0 auto;
          padding: 72px 0 84px;
        }

        .home-highlights__heading {
          margin: 0 0 10px;
          color: #172554;
          font-size: clamp(1.7rem, 3vw, 2.3rem);
          letter-spacing: -0.04em;
          text-align: center;
        }

        .home-highlights__intro {
          max-width: 580px;
          margin: 0 auto 32px;
          color: #64748b;
          line-height: 1.65;
          text-align: center;
        }

        .home-highlights__grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px;
        }

        .home-highlight-card {
          display: flex;
          min-height: 205px;
          flex-direction: column;
          align-items: flex-start;
          padding: 24px;
          border: 1px solid #e2e8f0;
          border-radius: 14px;
          background: #ffffff;
          box-shadow: 0 8px 24px rgba(15, 23, 42, 0.04);
        }

        .home-highlight-card__title {
          margin: 0 0 10px;
          color: #172554;
          font-size: 1.2rem;
        }

        .home-highlight-card__text {
          margin: 0 0 20px;
          color: #64748b;
          line-height: 1.6;
        }

        .home-highlight-card__link {
          margin-top: auto;
          color: #1d4ed8;
          font-weight: 700;
          text-decoration: none;
        }

        .home-highlight-card__link:hover {
          text-decoration: underline;
        }

        @media (max-width: 760px) {
          .home-hero__inner {
            width: calc(100% - 32px);
            min-height: 380px;
            padding: 52px 0;
          }

          .home-highlights {
            width: calc(100% - 32px);
            padding: 54px 0 62px;
          }

          .home-highlights__grid {
            grid-template-columns: 1fr;
          }

          .home-highlight-card {
            min-height: auto;
          }
        }
      `}</style>

      <div className="home-page">
        <Navbar />

        <main>
          <section className="home-hero">
            <div className="home-hero__inner">
              <div className="home-hero__content">
                <p className="home-hero__eyebrow">Welcome to MyWebsite</p>
                <h1 className="home-hero__title">A simple place to get started.</h1>
                <p className="home-hero__text">
                  Discover our products and services, learn more about us, or
                  get in touch. We are glad you are here.
                </p>
                <div className="home-hero__actions">
                  <Link className="home-button" to="/products">
                    Explore products
                  </Link>
                  <Link className="home-button home-button--secondary" to="/about">
                    Learn about us
                  </Link>
                </div>
              </div>
            </div>
          </section>

          <section className="home-highlights" aria-labelledby="home-highlights-title">
            <h2 className="home-highlights__heading" id="home-highlights-title">
              Explore the website
            </h2>
            <p className="home-highlights__intro">
              Find the information you need using the links below.
            </p>

            <div className="home-highlights__grid">
              {highlights.map((item) => (
                <article className="home-highlight-card" key={item.to}>
                  <h3 className="home-highlight-card__title">{item.title}</h3>
                  <p className="home-highlight-card__text">{item.description}</p>
                  <Link className="home-highlight-card__link" to={item.to}>
                    {item.linkLabel} →
                  </Link>
                </article>
              ))}
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}

export default Home;
