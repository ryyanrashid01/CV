import { projects } from "@/data/portfolio";

const asset = (path) => `${import.meta.env.BASE_URL}${path}`;
const find = (id) => projects.find((project) => project.id === id);

const lead = find("act");
const secondary = ["prism", "taqyeem", "wordle"].map(find);
const briefs = ["conformance", "intellibin"].map(find);

function Jumps({ project }) {
  if (!project.links.length) return null;
  return (
    <p className="jumps">
      {project.links.map((link) => (
        <a className="jump" key={link.href} href={link.href} target="_blank" rel="noreferrer noopener">
          {link.label}
        </a>
      ))}
    </p>
  );
}

export default function Work() {
  return (
    <section id="work">
      <div className="flag">
        <h2>Selected work</h2>
      </div>

      <article style={{ paddingBottom: "26px", borderBottom: "3px double var(--ink)" }}>
        <figure className="cut">
          <img src={asset(lead.image)} alt={lead.imageAlt} loading="lazy" />
          <span className="screen" aria-hidden="true" />
          <figcaption>
            {lead.imageAlt} &mdash; {lead.organization}.
          </figcaption>
        </figure>
        <h3 className="hed second">{lead.title}</h3>
        <p className="deck">{lead.description}</p>
        <p className="byline caps">
          {lead.organization} &middot; {lead.period} &middot; {lead.tech.join(", ")}
        </p>
        <div className="cols three">
          {lead.details.map((detail) => (
            <p key={detail}>{detail}</p>
          ))}
        </div>
        <Jumps project={lead} />
      </article>

      <div className="stories">
        {secondary.map((project) => (
          <article key={project.id}>
            <figure className="cut">
              <img src={asset(project.image)} alt={project.imageAlt} loading="lazy" />
              <span className="screen" aria-hidden="true" />
            </figure>
            <h3 className="hed small">{project.title}</h3>
            <p className="deck" style={{ fontSize: "14px" }}>
              {project.description}
            </p>
            <p className="byline caps">
              {project.organization} &middot; {project.period}
            </p>
            <Jumps project={project} />
          </article>
        ))}
      </div>

      <div className="briefs">
        <p className="caps" style={{ marginBottom: "6px" }}>
          In brief
        </p>
        {briefs.map((project) => (
          <article className="brief" key={project.id}>
            <h3 className="hed small">{project.title}</h3>
            <p className="when caps">{project.period}</p>
            <p className="sum">
              {project.description}{" "}
              <em>
                {project.organization} &middot; {project.tech.join(", ")}.
              </em>
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
