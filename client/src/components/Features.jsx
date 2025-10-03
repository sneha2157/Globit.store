import React from 'react';

const Features = () => {
  return (
    <section className="section features" id="features">
      <div className="container">
        <h2 className="section-title">Why Choose GloBit?</h2>
        
        <div className="features-grid">
          <div className="feature-card card">
            <div className="feature-icon">
              <i className="fas fa-lightbulb"></i>
            </div>
            <h3 className="feature-title">Unique Designs</h3>
            <p>Explore a curated collection of unique and handcrafted designs you won't find anywhere else.</p>
          </div>
          
          <div className="feature-card card">
            <div className="feature-icon">
              <i className="fas fa-calendar-alt"></i>
            </div>
            <h3 className="feature-title">Festive Collections</h3>
            <p>Special collections for every festival, from Diwali to Christmas, to make your celebrations brighter.</p>
          </div>
          
          <div className="feature-card card">
            <div className="feature-icon">
              <i className="fas fa-home"></i>
            </div>
            <h3 className="feature-title">Home Decor</h3>
            <p>Transform your home with our beautiful and elegant home decor items for every season.</p>
          </div>
          
          <div className="feature-card card">
            <div className="feature-icon">
              <i className="fas fa-gift"></i>
            </div>
            <h3 className="feature-title">Perfect Gifts</h3>
            <p>Find the perfect gift for your loved ones for any occasion.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
