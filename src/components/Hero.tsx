import React from "react";

const Hero: React.FC = () => {
  return (
    <section className="hero" id="acasa" aria-labelledby="hero-title">
      {/* Single H1 for the page */}
      <h1 id="hero-title" className="srOnly">
        Asociația BIMA
      </h1>

      {/* Hero Image Side */}
      <div className="heroMedia" aria-hidden="true">
        <img src="/images/hero.jpg" alt="" className="heroImage" />
      </div>

      {/* Hero Text Side */}
      <div className="heroText">
        {/* Big words are decorative, so don’t expose them as headings */}
        <div className="heroTitles" aria-hidden="true">
          <p className="heroTitle serif">Bunătate</p>
          <p className="heroTitle serif">Incluziune</p>
          <p className="heroTitle serif">Mobilitate</p>
          <p className="heroTitle serif">Accesibilitate</p>
        </div>

        <p className="heroLead">
          <strong>
            BIMA înseamnă Bunătate, Incluziune, Mobilitate și Accesibilitate
          </strong>{" "}
          — fundamentul tuturor programelor și acțiunilor noastre dedicate
          persoanelor cu dizabilități.
        </p>
      </div>
    </section>
  );
};

export default Hero;
