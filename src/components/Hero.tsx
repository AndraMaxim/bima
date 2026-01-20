import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="hero" id="acasa">
      {/* Hero Image Side */}
      <div className="heroMedia">
        <img
          src="/images/hero.jpg"
          alt="BIMA Team"
          className="heroImage"
        />
      </div>

      {/* Hero Text Side */}
      <div className="heroText">
        <div className="heroTitles">
          <h1 className="heroTitle serif">Bunătate</h1>
          <h1 className="heroTitle serif">Incluziune</h1>
          <h1 className="heroTitle serif">Mobilitate</h1>
          <h1 className="heroTitle serif">Accesibilitate</h1>
        </div>

        <p className="heroLead">
          <strong>BIMA înseamnă Bunătate, Incluziune, Mobilitate și Accesibilitate</strong> —
          fundamentul tuturor programelor și acțiunilor noastre dedicate persoanelor cu dizabilități.
        </p>
      </div>
    </section>
  );
};

export default Hero;