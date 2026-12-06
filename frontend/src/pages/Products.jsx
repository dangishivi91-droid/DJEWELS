import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const products = [
  {
    number: "01",
    name: "Product One",
    category: "Featured product",
    description:
      "Add a short description here to explain what this product does and who it is for.",
  },
  {
    number: "02",
    name: "Product Two",
    category: "Popular choice",
    description:
      "Use this space to share the main benefit or a helpful detail about your product.",
  },
  {
    number: "03",
    name: "Product Three",
    category: "New arrival",
    description:
      "Replace this sample text with clear information about this product and its features.",
  },
];

function Products() {
  return (
    <>
      <style>{`
        .products-page {
          color: #0f172a;
          font-family: Arial, Helvetica, sans-serif;
        }

        .products-hero {
          padding: 70px 20px 62px;
          background: linear-gradient(135deg, #eff6ff 0%, #f8fafc 60%, #eef2ff 100%);
          text-align: center;
        }

        .products-hero__eyebrow {
          margin: 0 0 12px;
          color: #1d4ed8;
          font-size: 0.85rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .products-hero__title {
          margin: 0;
          color: #172554;
          font-size: clamp(2.2rem, 5vw, 3.5rem);
          letter-spacing: -0.05em;
        }

        .products-hero__text {
          max-width: 620px;
          margin: 16px auto 0;
          color: #475569;
          font-size: 1.05rem;
          line-height: 1.7;
        }

        .products-list {
          width: min(1120px, calc(100% - 40px));
          margin: 0 auto;
          padding: 64px 0 82px;
        }

        .products-list__grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
        }

        .product-card {
          display: flex;
          min-height: 310px;
          flex-direction: column;
          box-sizing: border-box;
          padding: 26px;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          background: #ffffff;
          box-shadow: 0 10px 28px rgba(15, 23, 42, 0.05);
        }

        .product-card__visual {
          display: grid;
          width: 54px;
          height: 54px;
          place-items: center;
          margin-bottom: 24px;
          border-radius: 14px;
          background: #eff6ff;
          color: #1d4ed8;
          font-size: 1rem;
          font-weight: 750;
        }

        .product-card__category {
          margin: 0 0 8px;
          color: #64748b;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.07em;
          text-transform: uppercase;
        }

        .product-card__name {
          margin: 0 0 10px;
          color: #172554;
          font-size: 1.35rem;
        }

        .product-card__description {
          margin: 0 0 22px;
          color: #64748b;
          line-height: 1.65;
        }

        .product-card__link {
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

        .product-card__link:hover {
          border-color: #93c5fd;
          background: #eff6ff;
        }

        .products-cta {
          margin-top: 42px;
          padding: 28px;
          border-radius: 14px;
          background: #f8fafc;
          text-align: center;
        }

        .products-cta__title {
          margin: 0 0 8px;
          color: #172554;
          font-size: 1.35rem;
        }

        .products-cta__text {
          margin: 0 0 18px;
          color: #64748b;
          line-height: 1.6;
        }

        .products-cta__link {
          display: inline-flex;
          min-height: 44px;
          align-items: center;
          justify-content: center;
          padding: 0 17px;
          border-radius: 8px;
          background: #1d4ed8;
          color: #ffffff;
          font-weight: 700;
          text-decoration: none;
        }

        .products-cta__link:hover {
          background: #1e40af;
        }

        @media (max-width: 800px) {
          .products-list__grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 560px) {
          .products-hero {
            padding: 52px 16px 46px;
          }

          .products-list {
            width: calc(100% - 32px);
            padding: 42px 0 56px;
          }

          .products-list__grid {
            grid-template-columns: 1fr;
          }

          .product-card {
            min-height: 280px;
          }
        }
      `}</style>

      <div className="products-page">
        <Navbar />
        <main>
          <header className="products-hero">
            <p className="products-hero__eyebrow">What we offer</p>
            <h1 className="products-hero__title">Our Products</h1>
            <p className="products-hero__text">
              Browse our products below. Update these sample cards with your
              product names, details, and images.
            </p>
          </header>

          <section className="products-list" aria-label="Product list">
            <div className="products-list__grid">
              {products.map((product) => (
                <article className="product-card" key={product.number}>
                  <div className="product-card__visual" aria-hidden="true">
                    {product.number}
                  </div>
                  <p className="product-card__category">{product.category}</p>
                  <h2 className="product-card__name">{product.name}</h2>
                  <p className="product-card__description">
                    {product.description}
                  </p>
                  <Link className="product-card__link" to="/contact">
                    Ask about this product
                  </Link>
                </article>
              ))}
            </div>

            <div className="products-cta">
              <h2 className="products-cta__title">Need help choosing?</h2>
              <p className="products-cta__text">
                Contact us and tell us what you are looking for.
              </p>
              <Link className="products-cta__link" to="/contact">
                Contact us
              </Link>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}

export default Products;
