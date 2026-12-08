import { projects } from "@/data/portfolio";

const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

// Only genuine product captures exist, so only these four lead with an image.
const featuredIds = ["act", "prism", "taqyeem", "wordle"];
const featured = featuredIds.map((id) => projects.find((project) => project.id === id));
const rest = projects.filter((project) => !featuredIds.includes(project.id));

function Links({ links }) {
  if (!links.length) return null;
  return (
    <div className="links">
      {links.map((link) => (
        <a className="link" key={link.href} href={link.href} target="_blank" rel="noreferrer noopener">
          {link.label} &#8599;
        </a>
      ))}
    </div>
  );
}

export default function Work() {
  return (
    <section id="work">
      <div className="wrap">
        <div className="sec-head">
          <h2>Selected work</h2>
          <p className="label">01</p>
        </div>

        {featured.map((project) => (
          <article className="proj" key={project.id}>
            <figure>
              <img src={asset(project.image)} alt={project.imageAlt} loading="lazy" />
            </figure>
            <div className="proj-head">
              <h3>{project.title}</h3>
              <p className="year">{project.period}</p>
            </div>
            <p className="desc">{project.description}</p>
            <div className="foot">
              <p className="stack">
                {project.organization} &middot; {project.tech.join(", ")}
              </p>
              <Links links={project.links} />
            </div>
          </article>
        ))}

        <div className="compact">
          <p className="label">Also built</p>
          {rest.map((project) => (
            <article className="compact-row" key={project.id}>
              <h3>{project.title}</h3>
              <p className="year">{project.period}</p>
              <p className="desc">{project.description}</p>
              <p className="stack">
                {project.organization} &middot; {project.tech.join(", ")}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
