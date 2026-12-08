import { research } from "@/data/portfolio";

export default function Research() {
  return (
    <section id="research">
      <div className="wrap">
        <div className="sec-head">
          <h2>Research</h2>
          <p className="label">03</p>
        </div>
        {research.map((item) => (
          <article className="paper" key={item.id}>
            <h3>{item.title}</h3>
            <p className="meta">
              {item.venue} &middot; {item.type}
              {item.status ? ` · ${item.status.replace(/\.$/, "")}` : ""}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
