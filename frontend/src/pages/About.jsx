import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const values = [
  {
    number: "01",
    title: "Our purpose",
    description:
      "Share why your business or organization exists and the people you hope to help.",
  },
  {
    number: "02",
    title: "Our approach",
    description:
      "Explain what makes the way you work useful, thoughtful, or different for your customers.",
  },
  {
    number: "03",
    title: "Our commitment",
    description:
      "Describe the experience and support people can expect when they work with you.",
  },
];

function About() {
  return (
    <>
      <style>{`
        .about-page {
          color: #0f172a;
          font-family: Arial, Helvetica, sans-serif;
        }

        .about-hero {
          padding: 70px 20px 64px;
          background: linear-gradient(135deg, #eff6ff 0%, #f8fafc 60%, #eef2ff 100%);
          text-align: center;
        }

        .about-hero__eyebrow {
          margin: 0 0 12px;
          color: #1d4ed8;
          font-size: 0.85rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .about-hero__title {
          margin: 0;
          color: #172554;
          font-size: clamp(2.2rem, 5vw, 3.5rem);
          letter-spacing: -0.05em;
        }

        .about-hero__text {
          max-width: 650px;
          margin: 16px auto 0;
          color: #475569;
          font-size: 1.05rem;
          line-height: 1.7;
        }

        .about-story {
          width: min(940px, calc(100% - 40px));
          margin: 0 auto;
          padding: 74px 0;
        }

        .about-story__eyebrow {
          margin: 0 0 12px;
          color: #1d4ed8;
          font-size: 0.82rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .about-story__title {
          max-width: 700px;
          margin: 0 0 18px;
          color: #172554;
          font-size: clamp(1.8rem, 4vw, 2.6rem);
          letter-spacing: -0.045em;
          line-height: 1.15;
        }

        .about-story__text {
          max-width: 760px;
          margin: 0 0 14px;
          color: #64748b;
          font-size: 1rem;
          line-height: 1.8;
        }

        .about-values {
          padding: 66px 20px 74px;
          background: #f8fafc;
        }

        .about-values__inner {
          width: min(1120px, 100%);
          margin: 0 auto;
        }

        .about-values__heading {
          margin: 0 0 10px;
          color: #172554;
          font-size: clamp(1.7rem, 3vw, 2.3rem);
          letter-spacing: -0.04em;
          text-align: center;
        }

        .about-values__intro {
          max-width: 590px;
          margin: 0 auto 32px;
          color: #64748b;
          line-height: 1.65;
          text-align: center;
        }

        .about-values__grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
        }

        .about-value-card {
          padding: 25px;
          border: 1px solid #e2e8f0;
          border-radius: 14px;
          background: #ffffff;
        }

        .about-value-card__number {
          display: inline-block;
          margin-bottom: 20px;
          color: #2563eb;
          font-size: 0.9rem;
          font-weight: 750;
        }

        .about-value-card__title {
          margin: 0 0 10px;
          color: #172554;
          font-size: 1.2rem;
        }

        .about-value-card__text {
          margin: 0;
          color: #64748b;
          line-height: 1.65;
        }

        .about-cta {
          width: min(1120px, calc(100% - 40px));
          box-sizing: border-box;
          margin: 58px auto 70px;
          padding: 32px;
          border-radius: 15px;
          background: #172554;
          text-align: center;
        }

        .about-cta__title {
          margin: 0 0 9px;
          color: #ffffff;
          font-size: 1.45rem;
        }

        .about-cta__text {
          margin: 0 0 19px;
          color: #cbd5e1;
          line-height: 1.6;
        }

        .about-cta__link {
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

        .about-cta__link:hover {
          background: #eff6ff;
        }

        @media (max-width: 760px) {
          .about-values__grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 560px) {
          .about-hero {
            padding: 52px 16px 46px;
          }

          .about-story {
            width: calc(100% - 32px);
            padding: 52px 0;
          }

          .about-values {
            padding: 48px 16px 54px;
          }

          .about-cta {
            width: calc(100% - 32px);
            margin: 40px auto 52px;
            padding: 26px 18px;
          }
        }
      `}</style>

      <div className="about-page">
        <Navbar />
        <main>
          <header className="about-hero">
            <p className="about-hero__eyebrow">A little about us</p>
            <h1 className="about-hero__title">About MyWebsite</h1>
            <p className="about-hero__text">
              Introduce your business here with a short, welcoming summary of
              who you are and what you do.
            </p>
          </header>

          <section className="about-story" aria-labelledby="about-story-title">
            <p className="about-story__eyebrow">Our story</p>
            <h2 className="about-story__title" id="about-story-title">
              Tell visitors what matters most about your work.
            </h2>
            <p className="about-story__text">
              Use this section to share how your business began, who you serve,
              and the kind of problems you help solve. A few specific details
              make this story feel personal and helpful.
            </p>
            <p className="about-story__text">
              You can also introduce your team, your experience, or the ideas
              that guide your work. Replace this sample copy with your own story.
            </p>
          </section>

          <section className="about-values" aria-labelledby="about-values-title">
            <div className="about-values__inner">
              <h2 className="about-values__heading" id="about-values-title">
                What guides us
              </h2>
              <p className="about-values__intro">
                Describe the principles behind your work and the experience you
                want people to have.
              </p>
              <div className="about-values__grid">
                {values.map((value) => (
                  <article className="about-value-card" key={value.number}>
                    <span className="about-value-card__number" aria-hidden="true">
                      {value.number}
                    </span>
                    <h3 className="about-value-card__title">{value.title}</h3>
                    <p className="about-value-card__text">
                      {value.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="about-cta" aria-labelledby="about-cta-title">
            <h2 className="about-cta__title" id="about-cta-title">
              Have a question for us?
            </h2>
            <p className="about-cta__text">
              We would be glad to hear from you.
            </p>
            <Link className="about-cta__link" to="/contact">
              Contact us
            </Link>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}

export default About;
