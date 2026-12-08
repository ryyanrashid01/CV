import PaperShader from "@/components/paper-shader";
import Masthead from "@/components/masthead";
import Intro from "@/components/intro-section";
import Work from "@/components/work-section";
import Experience from "@/components/experience-section";
import Research from "@/components/research-section";
import Capabilities from "@/components/capabilities-section";
import Contact from "@/components/contact-section";
import { profile } from "@/data/portfolio";
import { useTheme } from "@/lib/use-theme";

const printed = new Date(__BUILD_DATE__).toLocaleDateString("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

export default function App() {
  const [theme, toggleTheme] = useTheme();
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      {/* One sheet: the stock and every mark on it scroll with the content. */}
      <div className="sheetwrap">
        <PaperShader theme={theme} />
        <div className="page">
          <Masthead theme={theme} toggleTheme={toggleTheme} />
          <main id="main-content">
            <Intro />
            <Work />
            <Experience />
            <Research />
            <Capabilities />
            <Contact />
          </main>
          <div className="colophon caps">
            <p>
              &copy; {new Date().getFullYear()} {profile.name}
            </p>
            <p>Set in Playfair Display &amp; Libre Baskerville</p>
            <p>Printed {printed}</p>
          </div>
        </div>
        {/* A strip holding the corner of the clipping down. */}
        <div className="tape t1" aria-hidden="true" />
        {/* Ink that did not quite take. Above the type, so it lifts it. */}
        <div className="smudge blot s1" aria-hidden="true" />
        <div className="smudge speck s4" aria-hidden="true" />
        <div className="smudge blot alt s5" aria-hidden="true" />
      </div>
    </>
  );
}
