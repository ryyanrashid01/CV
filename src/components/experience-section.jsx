import { experience } from "@/data/portfolio";

export default function Experience() {
  return (
    <section id="experience">
      <div className="wrap">
        <div className="sec-head">
          <h2>Experience</h2>
          <p className="label">02</p>
        </div>
        {experience.map((job) => (
          <article className="job" key={job.id}>
            <div>
              <h3>{job.organization}</h3>
              <p className="where">{job.location}</p>
            </div>
            <div>
              {job.roles.map((role) => (
                <p className="role" key={role.title}>
                  <span>{role.title}</span>
                  <span className="dates">
                    {role.dates}
                    {role.detail ? ` · ${role.detail}` : ""}
                  </span>
                </p>
              ))}
              <ul className="points">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
