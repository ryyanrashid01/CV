import { experience } from "@/data/portfolio";

const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

export default function Experience() {
  return (
    <section id="experience">
      <div className="flag">
        <h2>Experience</h2>
      </div>
      {experience.map((job) => (
        <article className="record" key={job.id}>
          <div className="orghead">
            {job.logo ? <img className="orgmark" src={asset(job.logo)} alt={job.logoAlt} loading="lazy" /> : null}
            <div>
              <h3 className="hed second">{job.organization}</h3>
              <p className="where caps">{job.location}</p>
            </div>
          </div>
          {job.roles.map((role) => (
            <p className="post" key={role.title}>
              <span>
                {role.title}
                {role.detail ? ` (${role.detail})` : ""}
              </span>
              <span className="when">{role.dates}</span>
            </p>
          ))}
          <div className="cols">
            {job.points.map((point) => (
              <p key={point}>{point}</p>
            ))}
          </div>
        </article>
      ))}
    </section>
  );
}
