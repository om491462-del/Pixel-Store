import { products } from "../../productsFilterShow";
import { useState } from 'react';
import { QuickViewModal } from './QuickViewModal';
import { useNavigate } from "react-router";
import './HomeMain.css';
import { Header } from "../../compents/header";

export function HomeMain({cart , searchWord , setSearchWord , loadCart}){
    const navigate = useNavigate();
    const [selectedProduct, setSelectedProduct] = useState(null);
    const trendingProducts = products
    .filter((product) => product.rating.count >= 150)
    .slice(0, 5);

  const topRatedProducts = products
    .filter((product) => product.rating.stars >= 4.5)
    .slice(0, 5);
    const accessoriesProducts =products.filter((product)=>(
        product.category === 'Accessories' ||
        product.category === 'Technology'
    )).slice(0,5);
    const sections = [
      { title: 'Trending Now', items: trendingProducts },
    { title: 'Top Rated', items: topRatedProducts },
    { title: 'Accessories & Tech', items: accessoriesProducts },
  ];

return (
    <>
      <title>Pixel Store</title>
      <Header cart={cart} searchWord={searchWord} setSearchWord={setSearchWord} />

      <div className="home-main">
        <div className="hero-banner">
          <div className="hero-text">
            <h1>Pixel Store</h1>
            <p>Discover top-rated picks and trending essentials.</p>
          </div>
          <button
            className="go-to-grid-btn"
            onClick={() => navigate('/products')}
          >
            Explore All Products →
          </button>
        </div>

        {sections.map((section) => (
          <section key={section.title} className="horizontal-section">
            <div className="section-header">
              <h2>{section.title}</h2>
              <button
                className="view-grid-link"
                onClick={() => navigate('/products')}
              >
                See all →
              </button>
            </div>

            <div className="horizontal-scroll-row">
              {section.items.map((product) => (
                <div
                  key={product.id}
                  className="horizontal-card"
                  onClick={() => setSelectedProduct(product)}
                >
                  <div className="horizontal-card-img">
                    <img loading="lazy" decoding="async" src={product.image} alt={product.name} />
                  </div>
                  <div className="horizontal-card-name">{product.name}</div>
                  <div className="horizontal-card-footer">
                    <span className="horizontal-card-price">
                      ${(product.priceCents / 100).toFixed(2)}
                    </span>
                    <span className="horizontal-card-rating">
                      ★ {product.rating.stars}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}

        <div className="bottom-cta">
          <button
            className="go-to-grid-btn large"
            onClick={() => navigate('/products')}
          >
            Browse Full Catalog & Filters →
          </button>
        </div>
      </div>
      <QuickViewModal
  product={selectedProduct}
  onClose={() => setSelectedProduct(null)}
  loadCart={loadCart}
/>
    </>
  );
}