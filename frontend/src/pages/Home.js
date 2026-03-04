import React from 'react';

function Home() {
  return (
    <section className="home-section">
      <div className="hero">
        <h2>Welcome to Aadhi Papers</h2>
        <p>Your trusted partner for premium disposable cup solutions</p>
      </div>
      <div className="features-section">
        <h3>Why Choose Aadhi Papers?</h3>
        <div className="features grid">
          <div className="card">
            <h4>Premium Quality</h4>
            <p>High-quality disposable cups manufactured to international standards.</p>
          </div>
          <div className="card">
            <h4>Wide Selection</h4>
            <p>Comprehensive range of tea, water, popcorn, and juice cups for all needs.</p>
          </div>
          <div className="card">
            <h4>Competitive Pricing</h4>
            <p>Bulk order discounts and affordable pricing for businesses of all sizes.</p>
          </div>
          <div className="card">
            <h4>Reliable Service</h4>
            <p>Timely delivery and dedicated customer support for your satisfaction.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;