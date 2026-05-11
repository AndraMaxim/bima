import React from "react";

type Project = {
  title: string;
  desc: string;
  img: string;
  imgAlt: string;
  period?: string;
};

const projects: Project[] = [
  {
    title: "Spectacol de dans",
    desc: "Poză de grup de la spectacolul de dans din piața Sf. Ioan.",
    img: "/images/projects/spectacol_sf_ioan.jpeg",
    imgAlt:
      "Poză de grup de la spectacolul din piața Sf. Ioan, în care apar: băieții din trupa, Irina și partenerul ei de dans, Alexandra și Mihai",
    period: "2025",
  },
  {
    title: "Biblioteca vie",
    desc: "Poză de grup cu toată lumea la sfârșitul activității biblioteca vie.",
    img: "/images/projects/biblioteca_vie.jpeg",
    imgAlt:
      "Poză de grup cu toată lumea la sfârșitul activității biblioteca vie",
    period: "2025",
  },
  {
    title: "Activitate la clasa albinuțelor",
    desc: "Poză de grup de la sfârșitul activității de la clasa 1 B, clasa albinuțelor.",
    img: "/images/projects/clasa_albinutelor.jpeg",
    imgAlt:
      "Poză de grup de la sfârșitul activității de la clasa 1 B, clasa albinuțelor.",
    period: "2025",
  },
  {
    title: "Concertul de Crăciun",
    desc: "Poză de la concertul de Crăciun, la scenă, în care apar băieții, echipa BIMA și Alexandra.",
    img: "/images/projects/concert_de_craciun.jpeg",
    imgAlt:
      "Poză de la concertul de Crăciun, la scenă, în care apar băieții, echipa BIMA și Alexandra.",
    period: "2025",
  },
  {
    title: "Proiecte sportive",
    desc: "Poză cu Tibi care aleargă în tandem cu Bogdan",
    img: "/images/projects/tandem_tibi_bogdan.jpeg",
    imgAlt: "Poză cu Tibi care aleargă în tandem cu Bogdan",
    period: "2025",
  },
];

const Projects: React.FC = () => {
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

        <ul className="projectsGrid" role="list">
          {projects.map((proj) => (
            <li key={proj.title} className="projectItem">
              <article
                className="projectCard"
                aria-labelledby={`proj-${proj.title}`}
              >
                <div className="projectMedia">
                  <img
                    src={proj.img}
                    alt={proj.imgAlt}
                    className="projectImage"
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <h3 id={`proj-${proj.title}`} className="projectTitle">
                  {proj.title}
                </h3>

                {proj.period && <p className="projectMeta">{proj.period}</p>}

                <p className="projectDesc">{proj.desc}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Projects;
