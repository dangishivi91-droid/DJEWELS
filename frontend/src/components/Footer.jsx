import { Link } from "react-router-dom";

const footerLinks = [
  { label: "Home", to: "/home" },
  { label: "Products", to: "/products" },
  { label: "Services", to: "/services" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

function Footer() {
  return (
    <>
      <style>{`
        .site-footer {
          background: #172554;
          color: #e2e8f0;
          font-family: Arial, Helvetica, sans-serif;
        }

        .site-footer__inner {
          width: min(1120px, calc(100% - 40px));
          margin: 0 auto;
          padding: 42px 0 20px;
        }

        .site-footer__main {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 32px;
          padding-bottom: 30px;
        }

        .site-footer__brand {
          display: inline-block;
          margin-bottom: 10px;
          color: #ffffff;
          font-size: 1.3rem;
          font-weight: 750;
          letter-spacing: -0.04em;
          text-decoration: none;
        }

        .site-footer__description {
          max-width: 360px;
          margin: 0;
          color: #cbd5e1;
          font-size: 0.95rem;
          line-height: 1.65;
        }

        .site-footer__heading {
          margin: 2px 0 12px;
          color: #ffffff;
          font-size: 0.95rem;
        }

        .site-footer__links {
          display: flex;
          flex-wrap: wrap;
          gap: 10px 20px;
          margin: 0;
          padding: 0;
          list-style: none;
        }

        .site-footer__link {
          color: #cbd5e1;
          font-size: 0.92rem;
          text-decoration: none;
          transition: color 150ms ease;
        }

        .site-footer__link:hover {
          color: #ffffff;
          text-decoration: underline;
        }

        .site-footer__bottom {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          padding-top: 18px;
          border-top: 1px solid rgba(226, 232, 240, 0.2);
          color: #cbd5e1;
          font-size: 0.85rem;
        }

        .site-footer__bottom p {
          margin: 0;
        }

        @media (max-width: 700px) {
          .site-footer__inner {
            width: calc(100% - 32px);
          }

          .site-footer__main {
            flex-direction: column;
            gap: 24px;
          }

          .site-footer__bottom {
            flex-direction: column;
          }
        }
      `}</style>

      <footer className="site-footer">
        <div className="site-footer__inner">
          <div className="site-footer__main">
            <div>
              <Link className="site-footer__brand" to="/home">
                MyWebsite
              </Link>
              <p className="site-footer__description">
                Thank you for visiting. Explore our pages to learn more about
                our products and services.
              </p>
            </div>

            <nav aria-label="Footer navigation">
              <h2 className="site-footer__heading">Quick links</h2>
              <ul className="site-footer__links">
                {footerLinks.map((link) => (
                  <li key={link.to}>
                    <Link className="site-footer__link" to={link.to}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="site-footer__bottom">
            <p>© {new Date().getFullYear()} MyWebsite. All rights reserved.</p>
            <p>Made with care.</p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
