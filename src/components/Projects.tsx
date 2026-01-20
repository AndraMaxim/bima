import React from 'react';

const Projects: React.FC = () => {
  const projects = [
    {
      title: 'Proiecte sociale',
      desc: 'Sprijin comunitar, incluziune și acces la servicii',
      img: '/images/projects/social.jpg',
    },
    {
      title: 'Proiecte educaționale',
      desc: 'Formare, orientare și dezvoltare personală',
      img: '/images/projects/educational.jpg',
    },
    {
      title: 'Proiecte sportive',
      desc: 'Activități adaptate, competiții și mobilitate activă.',
      img: '/images/projects/sportiv.jpg',
    },
  ];

  return (
    <section id="proiecte" className="projects">
      <div className="container">
        <h2 className="projectsTitle serif">Proiecte și activități</h2>

        <div className="projectsGrid">
          {projects.map((proj, idx) => (
            <article key={idx} className="projectCard">
              <div className="projectMedia">
                <img
                  src={proj.img}
                  alt={proj.title}
                  className="projectImage"
                />
              </div>

              <h3 className="projectTitle">{proj.title}</h3>
              <p className="projectDesc">{proj.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;