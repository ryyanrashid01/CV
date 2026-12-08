import { research } from "@/data/portfolio";

// "Manuscript" and "Manuscript under peer review" would otherwise print twice.
const note = (item) => {
  const status = item.status ? item.status.replace(/\.$/, "") : "";
  if (status && status.toLowerCase().startsWith(item.type.toLowerCase())) return status;
  return status ? `${item.type} · ${status}` : item.type;
};

export default function Research() {
  return (
    <section id="research">
      <div className="flag">
        <h2>Research &amp; publications</h2>
      </div>
      {research.map((item) => (
        <article className="record" key={item.id}>
          <h3 className="hed small">{item.title}</h3>
          <p className="byline caps">
            {item.venue} &middot; {note(item)}
          </p>
          <p style={{ marginTop: "10px", color: "var(--ink-soft)" }}>{item.description}</p>
        </article>
      ))}
    </section>
  );
}
