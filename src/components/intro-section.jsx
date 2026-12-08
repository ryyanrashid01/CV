import { profile } from "@/data/portfolio";

const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

export default function Intro() {
  return (
    <section className="lead-story" aria-label="Introduction">
      <div>
        <p className="caps" style={{ color: "var(--red)" }}>
          Abu Dhabi, United Arab Emirates
        </p>
        <h2 className="hed lead" style={{ marginTop: "10px" }}>
          AI/ML Engineer &amp; Software Engineer
        </h2>
        <p className="byline caps">Khalifa University &middot; Aamina Charitable Trust</p>
        <div className="cols flow">
          <p className="drop">{profile.summary}</p>
        </div>
      </div>
      <div className="aside">
        <p className="caps">In this edition</p>
        <div className="facts" style={{ marginTop: "10px" }}>
          <div>
            <span className="caps">Based in</span>
            <span>{profile.location}</span>
          </div>
          <div>
            <span className="caps">Research</span>
            <span>Unmanned traffic management, Khalifa University</span>
          </div>
          <div>
            <span className="caps">Enquiries</span>
            <span>
              <a className="jump" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </span>
          </div>
          <div>
            <span className="caps">Full record</span>
            <span>
              <a className="jump" href={asset(profile.resume)} download>
                Curriculum vitae (PDF)
              </a>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
