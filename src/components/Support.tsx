import React from "react";

const Support: React.FC = () => {
  return (
    <section id="sustine" className="support" aria-labelledby="support-title">
      <div className="container">
        <h2 id="support-title" className="supportTitle serif">
          Cum poți susține BIMA
        </h2>

        <p className="supportLead" id="support-desc">
          Modalități: redirecționare 3.5%, sponsorizări 20%, voluntariat,
          donații.
        </p>

        <div className="supportGrid" aria-describedby="support-desc">
          {/* 3.5% – link extern */}
          <a
            className="supportBtn supportBtnWhite"
            href="https://formular230.ro/asociatia-bima"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Redirecționează 3.5% către Asociația BIMA (se deschide într-o filă nouă)"
          >
            Redirecționează 3.5%
            <span className="srOnly"> (se deschide într-o filă nouă)</span>
          </a>

          {/* Sponsor – email */}
          <a
            className="supportBtn supportBtnBlue"
            href="mailto:contact@bima.ro?subject=Sponsor%20BIMA&body=Bun%C4%83%20ziua%2C%0A%0AA%C8%99%20dori%20s%C4%83%20discut%20despre%20o%20sponsorizare%20pentru%20Asocia%C8%9Bia%20BIMA.%0A%0AMul%C8%9Bumesc!"
            aria-label="Devino Sponsor – trimite email către Asociația BIMA"
          >
            Devino Sponsor
          </a>

          {/* Voluntariat – email */}
          <a
            className="supportBtn supportBtnGreen"
            href="mailto:contact@bima.ro?subject=Voluntariat%20BIMA&body=Bun%C4%83%20ziua%2C%0A%0AA%C8%99%20dori%20s%C4%83%20m%C4%83%20implic%20ca%20voluntar%20%C3%AEn%20activit%C4%83%C8%9Bile%20BIMA.%0A%0AMul%C8%9Bumesc!"
            aria-label="Voluntariat – trimite email către Asociația BIMA"
          >
            Voluntariat
          </a>

          {/* Donații – email */}
          <a
            className="supportBtn supportBtnMint"
            href="mailto:contact@bima.ro?subject=Donatie%20BIMA&body=Bun%C4%83%20ziua%2C%0A%0AA%C8%99%20dori%20s%C4%83%20fac%20o%20dona%C8%9Bie%20pentru%20Asocia%C8%9Bia%20BIMA.%20V%C4%83%20rog%20s%C4%83%20%C3%AEmi%20trimite%C8%9Bi%20detaliile%20necesare.%0A%0AMul%C8%9Bumesc!"
            aria-label="Donează Acum – trimite email către Asociația BIMA"
          >
            Donează Acum
          </a>
        </div>
      </div>
    </section>
  );
};

export default Support;
