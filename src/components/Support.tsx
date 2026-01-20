import React from 'react';

const Support: React.FC = () => {
  return (
    <section id="sustine" className="support">
      <div className="container">
        <h2 className="supportTitle serif">Cum poți susține BIMA</h2>

        <p className="supportLead">
          Modalități: redirecționare 3.5%, sponsorizări 20%, voluntariat, donații.
        </p>

        <div className="supportGrid">
          <button className="supportBtn supportBtnWhite">
            Redirecționează 3.5%
          </button>

          <button className="supportBtn supportBtnBlue">
            Devino Sponsor
          </button>

          <button className="supportBtn supportBtnGreen">
            Voluntariat
          </button>

          <button className="supportBtn supportBtnMint">
            Donează Acum
          </button>
        </div>
      </div>
    </section>
  );
};

export default Support;