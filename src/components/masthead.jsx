import { profile } from "@/data/portfolio";
import { Logo } from "@/components/logo";

const printed = new Date(__BUILD_DATE__);
const dateLine = printed
  .toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })
  .toUpperCase();

export default function Masthead({ theme, toggleTheme }) {
  return (
    <header id="top">
      <div className="dateline caps">
        <span className="pressmark">
          <Logo title={`${profile.name} — top of page`} />
          Vol. I &mdash; No. 1
        </span>
        <span>{dateLine}</span>
        <button type="button" className="caps" onClick={toggleTheme}>
          {theme === "dark" ? "Morning Edition" : "Late Edition"}
        </button>
      </div>
      <div className="nameplate">
        <h1>{profile.name}</h1>
        <p className="motto">
          Machine learning, real-time systems and production software &middot; {profile.location}
        </p>
      </div>
      <div className="rules" />
      <nav className="indexbar caps" aria-label="Sections">
        <a href="#work">Work</a>
        <a href="#experience">Experience</a>
        <a href="#research">Research</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}
