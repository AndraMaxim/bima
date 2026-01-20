'use client';

import React from 'react';

const Header: React.FC = () => {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="siteHeader">
      <div className="container siteHeaderInner">
        <div
          className="brand"
          onClick={() => scrollTo('acasa')}
          role="button"
        >
          <img
            src="/images/logo.jpg"
            alt="BIMA Logo"
            className="brandSvg"
          />
        </div>

        <nav className="siteNav" aria-label="Navigație">
          <button onClick={() => scrollTo('acasa')} className="navLink">Acasă</button>
          <button onClick={() => scrollTo('despre')} className="navLink">Despre noi</button>
          <button onClick={() => scrollTo('proiecte')} className="navLink">Proiecte & Activități</button>
          <button onClick={() => scrollTo('sustine')} className="navLink navNoWrap">Cum poți susține</button>
          <button onClick={() => scrollTo('contact')} className="navLink">Contact</button>
        </nav>
      </div>
    </header>
  );
};

export default Header;