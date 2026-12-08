import { profile } from "@/data/portfolio";

const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

export default function Contact() {
  return (
    <section id="contact">
      <div className="wrap">
        <div className="sec-head">
          <h2>Get in touch</h2>
          <p className="label">06</p>
        </div>
        <a className="contact-mail" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <div className="elsewhere">
          {profile.links
            .filter((link) => link.label !== "Email")
            .map((link) => (
              <a className="link" key={link.href} href={link.href} target="_blank" rel="noreferrer noopener">
                {link.label} &#8599;
              </a>
            ))}
          <a className="link" href={asset(profile.resume)} download>
            Download CV &#8595;
          </a>
          <a className="link" href={`tel:${profile.phone.replace(/\s/g, "")}`}>
            {profile.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
