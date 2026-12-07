import { policies } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Policies() {
  return (
    <section id="politicas" aria-labelledby="politicas-title" className="bg-nude-100 py-24 lg:py-32">
      <div className="container">
        <SectionHeading id="politicas-title" eyebrow={policies.eyebrow} title={policies.title} description={policies.description} />

        <ol className="mx-auto mt-14 grid max-w-5xl gap-5 md:grid-cols-2">
          {policies.items.map((item, i) => (
            <li
              key={item.title}
              data-reveal
              style={{ "--reveal-delay": `${(i % 2) * 100}ms` } as React.CSSProperties}
              className="card p-6 sm:p-7"
            >
              <div className="flex items-center gap-3">
                <span className="step-badge" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-2xl font-semibold text-blush-700">{item.title}</h3>
              </div>
              <ul className="mt-5 space-y-2.5">
                {item.points.map((point) => (
                  <li key={point} className="flex gap-3 leading-relaxed text-ink-soft">
                    <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blush-400" />
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
