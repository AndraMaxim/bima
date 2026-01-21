'use client';

import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="siteHeader">
      <div className="container siteHeaderInner">
        {/* Logo – link real */}
        <a href="#acasa" className="brand">
          <img
            src="/images/logo.svg"
            alt="Asociația BIMA - Acasă"
            className="brandSvg"
          />
        </a>

        {/* Navigație principală */}
        <nav className="siteNav" aria-label="Navigație principală">
          <a href="#acasa" className="navLink">Acasă</a>
          <a href="#despre" className="navLink">Despre noi</a>
          <a href="#proiecte" className="navLink">Proiecte & Activități</a>
          <a href="#sustine" className="navLink navNoWrap">Cum poți susține</a>
          <a href="#contact" className="navLink">Contact</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;