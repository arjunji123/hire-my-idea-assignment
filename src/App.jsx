import React, { useState, useEffect } from 'react';
import './App.css';
import Logo from './components/Logo';

const products = [
  {
    id: 1,
    name: "Fig and Olive Crackers, Fig and Olive",
    brand: "Lesley Stowe",
    score: "46/100",
    status: "Avoid",
    color: "#ff4d4d",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=300",
    advice: "This product's low score mainly comes from the presence of processed sugars and additives that may not align with a whole-food diet."
  },
  {
    id: 2,
    name: "Organic Extra Virgin Olive Oil",
    brand: "Pure Harvest",
    score: "92/100",
    status: "Excellent",
    color: "#2ecc71",
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbadcbaf?auto=format&fit=crop&q=80&w=300",
    advice: "An excellent choice for healthy fats! This oil is cold-pressed and contains high levels of antioxidants and monounsaturated fats."
  },
  {
    id: 3,
    name: "Whole Grain Rolled Oats",
    brand: "Nature's Path",
    score: "85/100",
    status: "Good",
    color: "#f1c40f",
    image: "https://images.unsplash.com/photo-1586439702132-076114867104?auto=format&fit=crop&q=80&w=300",
    advice: "Great source of fiber and slow-release energy. Low in processing and high in nutrition. Top with fruits for a complete breakfast."
  }
];

const solutions = [
  { 
    title: "Allergy Scanning", 
    desc: "Scan groceries and even bottled water to reveal hidden ingredients", 
    icon: "🍯" 
  },
  { 
    title: "Gluten Free Scanning", 
    desc: "Wheat, barley, rye, or their derivatives, the scanner flags any gluten-containing ingredients", 
    icon: "🌾" 
  },
  { 
    title: "Dairy and Lactose Scanning", 
    desc: "Detect common dairy-derived ingredients like casein, whey, lactose, and more", 
    icon: "🥛" 
  },
  { 
    title: "Ingredient Checking", 
    desc: "Decode complex ingredient labels in seconds, with easy-to-understand alerts.", 
    icon: "📝" 
  }
];

const Navigation = ({ onOpenMenu }) => (
  <nav>
    <div className="logo"><Logo /></div>
    <div className="nav-links desktop-only">
      <a href="#solutions">Solutions <ChevronDown /></a>
      <a href="#features">Features</a>
      <a href="#pricing">Pricing</a>
      <a href="#blog">Blog <ChevronDown /></a>
      <a href="#restaurants">Restaurants</a>
      <a href="#food">Food <ChevronDown /></a>
    </div>
    <div className="nav-actions desktop-only">
      <a href="#signin">Sign in</a>
      <button className="btn-get-olive">Get Olive <ArrowRight /></button>
    </div>
    <button className="hamburger mobile-only" onClick={onOpenMenu}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
    </button>
  </nav>
);

const MobileMenu = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  return (
    <div className="mobile-menu-overlay">
      <div className="mobile-menu-content">
        <div className="mobile-menu-header">
          <Logo />
          <button className="close-btn" onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>
        
        <div className="menu-scroll-area">
          <div className="menu-section">
            <h4 className="section-title">Solutions</h4>
            {solutions.map((item, idx) => (
              <div key={idx} className="solution-item">
                <div className="solution-icon">{item.icon}</div>
                <div className="solution-info">
                  <h5>{item.title}</h5>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="menu-links">
            {["Features", "Pricing", "Blog", "Restaurants", "Food", "Sign in"].map((link, idx) => (
              <a key={idx} href={`#${link.toLowerCase()}`} onClick={onClose}>{link}</a>
            ))}
          </div>

          <button className="btn-get-olive full-width">Get Olive <ArrowRight /></button>
        </div>
      </div>
    </div>
  );
};

const ChevronDown = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
);

const ArrowRight = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-7-7 7 7-7 7" /></svg>
);

const AppleIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M17.05 20.28c-.96.95-2.18 1.78-3.4 1.72-1.18-.06-1.57-.75-2.95-.75s-1.83.71-2.95.78a5.2 5.2 0 01-3.45-1.78c-2.31-2.28-2.61-6.19-.8-8.4a4.4 4.4 0 013.6-1.8c1.1 0 1.83.67 2.65.67s1.65-.74 2.92-.74a4.08 4.08 0 013.5 1.95 3.9 3.9 0 00-2.34 3.52 3.8 3.8 0 002.22 3.84zM12.03 7.25a3.67 3.67 0 012.5-1.25c.03 2.15-2.12 3.96-2.5 3.96-.03-2.15 2.12-2.71 2.5-2.71z" /></svg>
);

const PhoneSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % products.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="visualization">
      <div className="floating-elements">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className={`float-card ${i <= 2 ? 'left' : 'right'}-${(i % 2) + 1}`}>
            <div className="image" style={{ backgroundImage: `url(https://images.unsplash.com/photo-${1542838132 + i}?auto=format&fit=crop&q=80&w=200)` }}></div>
          </div>
        ))}
      </div>

      <div className="phone-mockup">
        <div className="phone-island"></div>
        <div className="phone-screen">
          <div className="carousel-track" style={{ transform: `translateX(-${activeIndex * 100}%)` }}>
            {products.map((product) => (
              <div key={product.id} className="carousel-item">
                <img src={product.image} alt={product.name} className="main-product-img" />
              </div>
            ))}
          </div>

          <div className="product-details-container" key={activeIndex}>
            <div className="slide-up-content">
              <div className="drag-handle"></div>
              <div className="product-header">
                <div>
                  <h3>{products[activeIndex].name}</h3>
                  <p className="brand">{products[activeIndex].brand}</p>
                </div>
                <div className="actions">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8m-16-4l7-7 7 7m-7-7v13"/></svg>
                </div>
              </div>

              <div className="score-badge">
                <span className="dot" style={{ backgroundColor: products[activeIndex].color }}></span>
                <span className="score">{products[activeIndex].score}</span>
                <span className="status">{products[activeIndex].status}</span>
              </div>

              <div className="advice-box">
                <div className="expert-header">
                  <div className="expert-icon">🥑</div>
                  <span>Oliver Says:</span>
                </div>
                <p>"{products[activeIndex].advice}"</p>
              </div>

              <div className="breakdown">
                <h4>Breakdown</h4>
                <div className="placeholder-lines">
                  <div className="line"></div>
                  <div className="line short"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Hero = () => (
  <section className="hero">
    <div className="container">
      <div className="social-proof">
        <div className="avatar-stack">
          {[1,2,3,4].map(i => <div key={i} className="avatar" style={{ backgroundImage: `url(https://i.pravatar.cc/100?u=${i})` }}></div>)}
          <div className="avatar stack-plus">3K+</div>
        </div>
        <span className="trust-text">Trusted by thousands of healthy families</span>
      </div>
      <h1>The Safest Way to <br /> Shop for Groceries</h1>
      <p>Use the Olive Food Scanner App to Instantly Eliminate Harmful Ingredients from Your Family's Diet and Get Expert-Backed Food Insights</p>
      <button className="btn-download"><AppleIcon />Download for iOS</button>
      <PhoneSection />
    </div>
  </section>
);

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="App">
      <Navigation onOpenMenu={() => setIsMenuOpen(true)} />
      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      <Hero />
      <div className="bottom-clip"></div>
    </div>
  );
}

export default App;
