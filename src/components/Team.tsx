import React from 'react';

const Team: React.FC = () => {
  const members = [
    { name: 'Nume Prenume', role: 'Președinte / Coordonator programe', img: '/images/team/B.jpg' },
    { name: 'Nume Prenume', role: 'Manager proiect', img: '/images/team/I.jpg' },
    { name: 'Nume Prenume', role: 'Terapeut / Instructor', img: '/images/team/M.jpg' },
    { name: 'Nume Prenume', role: 'Președinte / Coordonator programe', img: '/images/team/A.jpg' },
  ];

  return (
    <section id="echipa" className="team">
      <div className="container">
        <h2 className="teamTitle serif">Echipa</h2>

        <div className="teamGrid">
          {members.map((member, idx) => (
            <div key={idx} className="teamMember">
              <div className="teamAvatar">
                <img
                  src={member.img}
                  alt={member.name}
                  className="teamImage"
                />
              </div>

              <h3 className="teamName">{member.name}</h3>
              <p className="teamRole">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;