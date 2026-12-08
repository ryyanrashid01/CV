import { profile } from "@/data/portfolio";

const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

export default function Contact() {
  return (
    <section id="contact">
      <div className="flag">
        <h2>Correspondence</h2>
      </div>
      <div className="notice center classified">
        <p className="caps">Enquiries invited</p>
        <a className="big" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <div className="row caps">
          {profile.links
            .filter((link) => link.label !== "Email")
            .map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noreferrer noopener">
                {link.label}
              </a>
            ))}
          <a href={asset(profile.resume)} download>
            Curriculum vitae
          </a>
          <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a>
        </div>
      </div>
    </section>
  );
}
