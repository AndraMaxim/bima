import React from 'react';

const About: React.FC = () => {
  return (
    <section id="despre" className="about">
      {/* Who We Are */}
      <div className="aboutCol aboutColBlue">
        <h2 className="aboutTitle serif">Cine suntem</h2>
        <p className="aboutText">
          Asociația BIMA este o organizație non-profit care sprijină incluziunea și participarea
          persoanelor cu dizabilități prin proiecte sociale, educaționale și sportive.
        </p>
      </div>

      {/* Mission & Values */}
      <div className="aboutCol aboutColGreen">
        <h2 className="aboutTitle serif">Misiune & valori</h2>

        <div className="aboutStack">
          <p className="aboutText">
            <strong>Misiune:</strong> Promovăm incluziunea socială, educațională și sportivă pentru
            toate persoanele, indiferent de abilitate.
          </p>

          <p className="aboutText">
            <strong>Valori:</strong> accesibilitate, solidaritate, profesionalism.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;