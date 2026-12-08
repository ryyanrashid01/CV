import { capabilities, education } from "@/data/portfolio";

export default function Capabilities() {
  return (
    <>
      <section id="skills">
        <div className="wrap">
          <div className="sec-head">
            <h2>Skills</h2>
            <p className="label">04</p>
          </div>
          <div className="skills">
            {capabilities.map((group) => (
              <div key={group.id}>
                <h3>{group.name}</h3>
                <p>{group.skills.join(", ")}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="education">
        <div className="wrap">
          <div className="sec-head">
            <h2>Education</h2>
            <p className="label">05</p>
          </div>
          <div className="facts">
            <div>
              <span className="label">Degree</span>
              <span>
                {education.degree}, {education.institution} &middot; {education.dates}
              </span>
            </div>
            <div>
              <span className="label">Focus</span>
              <span>
                {education.specialization}, minor in {education.minor} &middot; CGPA {education.cgpa}
              </span>
            </div>
            <div>
              <span className="label">Recognition</span>
              <span>{education.recognition.join(", ")}</span>
            </div>
            <div>
              <span className="label">Presented</span>
              <span>{education.presentations.map((item) => `${item.project}, ${item.event}`).join("; ")}</span>
            </div>
            <div>
              <span className="label">Languages</span>
              <span>{education.languages.join("; ")}</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
