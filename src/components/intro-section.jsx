import { profile } from "@/data/portfolio";

const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

export default function Intro() {
  return (
    <section id="top" className="hero">
      <div className="wrap">
        <h1>
          Mohammad
          <br />
          Ryyan Rashid
        </h1>
        <div className="sub">
          <p className="label">{profile.role}</p>
          <p className="label">{profile.location}</p>
        </div>
        <p className="bio">{profile.summary}</p>
        <div className="actions">
          <a className="btn" href={asset(profile.resume)} download>
            Download CV
          </a>
          <a className="btn ghost" href="#work">
            See the work
          </a>
        </div>
      </div>
    </section>
  );
}
