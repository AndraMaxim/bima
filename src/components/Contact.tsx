import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="contactTitle serif">Contact</h2>
        <p className="contactLead">
          Ne poți găsi aici:
        </p>

        <div className="contactLinks">
          <a className="contactLink" href="https://facebook.com" target="_blank" rel="noreferrer">
            Facebook
          </a>
          <a className="contactLink" href="https://youtube.com" target="_blank" rel="noreferrer">
            YouTube
          </a>
          <a className="contactLink" href="tel:+40700000000">
            +40 700 000 000
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;