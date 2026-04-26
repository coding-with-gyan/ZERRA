import React from 'react';
import ProductCard from '../components/ProductCard';
import { useAppContext } from '../context/AppContext';
import { Droplets } from 'lucide-react';
import './Home.css';

const Home = () => {
  const { products, searchQuery } = useAppContext();

  const filteredProducts = products.filter(product => 
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    product.size.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const scrollToShop = () => {
    document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="home-page">
      <header className="home-hero">
        <div className="hero-bg"></div>
        <div className="container hero-split">
          <div className="hero-left">
            <h1 className="hero-title" style={{ fontFamily: "'Times New Roman', serif" }}>
              DOUBLE<br/><span className="text-highlight">THE CHILL!</span>
            </h1>
            <p className="hero-subtitle" style={{ fontFamily: "'Brush Script MT', cursive", fontSize: '2.5rem', color: '#006b5a', marginTop: '-10px' }}>
              The Eyes of Truth...
            </p>
            <p className="hero-desc">
              Refresh your senses with ZERRA. Purified Minerals Water with RO, UV, and Mineral Additive.
            </p>
            <button className="btn hero-btn-action" onClick={scrollToShop}>
              Shop Now
            </button>
          </div>
          <div className="hero-right">
            <img src="/bottle.png" alt="ZERRA Water" className="hero-main-bottle animate-float" />
            <div className="hero-badge">
              <span>RO</span> <span>UV</span>
            </div>
          </div>
        </div>
      </header>

      <section className="benefits-section container">
        <div className="benefits-grid">
          <div className="benefit-card glass" style={{ background: 'rgba(0,0,0,0.4)', border: '1px solid #ff66d8' }}>
            <h3 style={{ color: '#ff66d8', fontSize: '3rem', margin: 0 }}>RO</h3>
            <p style={{ color: '#fff', fontSize: '0.9rem' }}>Reverse Osmosis technology.</p>
          </div>
          <div className="benefit-card glass" style={{ background: 'rgba(0,0,0,0.4)', border: '1px solid #ff66d8' }}>
            <h3 style={{ color: '#ff66d8', fontSize: '3rem', margin: 0 }}>UV</h3>
            <p style={{ color: '#fff', fontSize: '0.9rem' }}>Advanced UV protection.</p>
          </div>
          <div className="benefit-card glass" style={{ background: 'rgba(0,0,0,0.4)', border: '1px solid #fff' }}>
            <h3 style={{ color: '#fff', fontFamily: "'Brush Script MT', cursive", fontSize: '2.5rem', fontWeight: 400, margin: 0, textTransform: 'none' }}>Mineral Additive</h3>
            <p style={{ color: '#fff', fontSize: '0.9rem' }}>Enriched with essential minerals.</p>
          </div>
        </div>
      </section>

      <section className="about-section container" id="about">
        <div className="about-content glass">
          <div className="section-header">
            <h2>About Us</h2>
            <div className="underline"></div>
          </div>
          <div className="about-grid">
            <div className="about-text">
              <h3>Our Journey to Purity</h3>
              <p>
                At ZERRA, our philosophy is simple: water is the essence of life, and it deserves to be consumed in its purest form. 
                Guided by our motto, <strong>"The Eyes of Truth..."</strong>, we have revolutionized the hydration industry.
              </p>
              <p>
                Every drop of ZERRA goes through rigorous 90-step quality tests, incorporating advanced <strong>Reverse Osmosis (RO)</strong> and <strong>Ultraviolet (UV)</strong> protection. But we don't stop at purity. We carefully enrich our water with a proprietary <strong>Mineral Additive</strong> to ensure it not only hydrates but replenishes your body with essential nutrients, leaving a signature sweet taste.
              </p>
              <button className="btn btn-primary mt-4">Read Our Full Story</button>
            </div>
            <div className="about-image-wrapper">
              <img src="/bottle.png" alt="ZERRA Quality" className="about-img" />
              <div className="quality-badge">100% Pure</div>
            </div>
          </div>
        </div>
      </section>

      <section className="products-section container" id="shop">
        <div className="section-header">
          <h2>Our Products</h2>
          <div className="underline"></div>
        </div>
        
        <div className="products-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <p className="no-products">No products found matching "{searchQuery}"</p>
          )}
        </div>
      </section>

      <section className="brands-section container" id="brands">
        <div className="section-header">
          <h2>Our Brands</h2>
          <div className="underline"></div>
        </div>
        <div className="brands-grid">
          <div className="brand-card glass">
            <h3>ZERRA Pure</h3>
            <p>Your everyday companion for perfect hydration. Available in all sizes.</p>
          </div>
          <div className="brand-card glass">
            <h3>ZERRA Premium</h3>
            <p>Elegantly packaged in glass. For fine dining and exclusive events.</p>
          </div>
          <div className="brand-card glass">
            <h3>ZERRA Sparkling</h3>
            <p>A burst of effervescence. Carbonated to perfection for a refreshing kick.</p>
          </div>
          <div className="brand-card glass">
            <h3>ZERRA Limonata</h3>
            <p>Our signature lime cooler. Double the chill, double the fun!</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
