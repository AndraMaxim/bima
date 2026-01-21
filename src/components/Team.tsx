import React from 'react';

const Team: React.FC = () => {
  const members = [
    { name: 'Bogdan Dumitru Suciu', role: 'Psihoterapeut', img: '/images/team/B.jpg' },
    { name: 'Irina Coșescu', role: 'Manager proiect', img: '/images/team/I.jpg' },
    { name: 'Mihai Nistor', role: 'Terapeut / Profesor', img: '/images/team/M.jpg' },
    { name: 'Adriana Nicoleta Moldovean', role: 'Asistent medical', img: '/images/team/A.jpg' },
  ];

  return (
    <section
      id="echipa"
      className="team"
      aria-labelledby="team-title"
    >
      <div className="container">
        <h2 id="team-title" className="teamTitle serif">
          Echipa
        </h2>

        <ul className="teamGrid" aria-label="Membrii echipei BIMA">
          {members.map((member, idx) => {
            const nameId = `team-name-${idx}`;
            const roleId = `team-role-${idx}`;

            return (
              <li key={idx} className="teamItem">
                <article
                  className="teamMember"
                  aria-labelledby={nameId}
                  aria-describedby={roleId}
                >
                  <div className="teamAvatar">
                    <img
                      src={member.img}
                      alt={member.name}
                      className="teamImage"
                      loading="lazy"
                    />
                  </div>

                  <h3 id={nameId} className="teamName">
                    {member.name}
                  </h3>
                  <p id={roleId} className="teamRole">
                    {member.role}
                  </p>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default Team;