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
    <section
      id="proiecte"
      className="projects"
      aria-labelledby="projects-title"
    >
      <div className="container">
        <h2 id="projects-title" className="projectsTitle serif">
          Proiecte și activități
        </h2>

        <div className="projectsGrid">
          {projects.map((proj, idx) => {
            const titleId = `project-title-${idx}`;
            const descId = `project-desc-${idx}`;

            return (
              <article
                key={idx}
                className="projectCard"
                aria-labelledby={titleId}
                aria-describedby={descId}
              >
                <div className="projectMedia">
                  <img
                    src={proj.img}
                    alt={proj.title}
                    className="projectImage"
                    loading="lazy"
                  />
                </div>

                <h3 id={titleId} className="projectTitle">
                  {proj.title}
                </h3>
                <p id={descId} className="projectDesc">
                  {proj.desc}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;