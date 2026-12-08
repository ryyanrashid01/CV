import { capabilities, education } from "@/data/portfolio";

const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

export default function Capabilities() {
  return (
    <>
      <section id="skills">
        <div className="flag">
          <h2>Skills</h2>
        </div>
        <div className="listing">
          {capabilities.map((group) => (
            <div key={group.id}>
              <h3>{group.name}</h3>
              <p>{group.skills.join(", ")}</p>
            </div>
          ))}
        </div>
      </section>
      <section id="education">
        <div className="flag">
          <h2>Education &amp; honours</h2>
        </div>
        <div className="notice">
          {education.logo ? (
            <div className="orghead" style={{ marginBottom: "14px" }}>
              <img className="orgmark tall" src={asset(education.logo)} alt={education.logoAlt} loading="lazy" />
              <h3 className="hed small">{education.institution}</h3>
            </div>
          ) : null}
          <div className="facts">
            <div>
              <span className="caps">Degree</span>
              <span>
                {education.degree} &middot; {education.dates}
              </span>
            </div>
            <div>
              <span className="caps">Focus</span>
              <span>
                {education.specialization}, minor in {education.minor} &middot; CGPA {education.cgpa}
              </span>
            </div>
            <div>
              <span className="caps">Recognition</span>
              <span>{education.recognition.join(", ")}</span>
            </div>
            <div>
              <span className="caps">Presented</span>
              <span>{education.presentations.map((item) => `${item.project}, ${item.event}`).join("; ")}</span>
            </div>
            <div>
              <span className="caps">Languages</span>
              <span>{education.languages.join("; ")}</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
