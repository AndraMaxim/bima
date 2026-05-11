import React from "react";

const About: React.FC = () => {
  return (
    <section id="despre" className="about" aria-labelledby="about-title">
      {/* Section title for screen readers */}
      <h2 id="about-title" className="srOnly">
        Despre Asociația BIMA
      </h2>

      {/* Who We Are */}
      <div className="aboutCol aboutColBlue" aria-labelledby="who-title">
        <h3 id="who-title" className="aboutTitle serif">
          Cine suntem
        </h3>
        <p className="aboutText">
          Asociația BIMA este o organizație non-profit care sprijină incluziunea
          și participarea persoanelor cu dizabilități prin proiecte sociale,
          educaționale și sportive.
        </p>
      </div>

      {/* Mission & Values */}
      <div className="aboutCol aboutColGreen" aria-labelledby="mission-title">
        <h3 id="mission-title" className="aboutTitle serif">
          Misiune & valori
        </h3>

        <div className="aboutStack">
          <p className="aboutText">
            <strong>Misiune:</strong> Promovăm incluziunea socială, educațională
            și sportivă pentru toate persoanele, indiferent de abilitate.
          </p>

          <p className="aboutText">
            <strong>Valori:</strong> accesibilitate, solidaritate,
            profesionalism.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
