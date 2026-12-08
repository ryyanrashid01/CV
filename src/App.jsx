import SiteHeader from "@/components/site-header";
import Intro from "@/components/intro-section";
import Work from "@/components/work-section";
import Experience from "@/components/experience-section";
import Research from "@/components/research-section";
import Capabilities from "@/components/capabilities-section";
import Contact from "@/components/contact-section";
import { profile } from "@/data/portfolio";
import { Logo } from "@/components/logo";
import { useTheme } from "@/lib/use-theme";

export default function App() {
  const [theme, toggleTheme] = useTheme();
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <SiteHeader theme={theme} toggleTheme={toggleTheme} />
      <main id="main-content">
        <Intro />
        <Work />
        <Experience />
        <Research />
        <Capabilities />
        <Contact />
      </main>
      <footer className="site-footer">
        <div className="wrap">
          <p className="label foot-mark">
            <Logo />
            <span>
              &copy; {new Date().getFullYear()} {profile.name}
            </span>
          </p>
          <p className="label">{profile.location}</p>
        </div>
      </footer>
    </>
  );
}
