import { ArrowRight, CalendarDays, BookOpen, Server } from "lucide-react";
import { PageHeading } from "../components/PageHeading";
import { useSiteLink } from "../components/Layout";
import { siteTitle, initiators, seminarUrl, matrixSpaceUrl, navigationLabels } from "../site";
import type { Lang, View } from "../types";
import landingText from "../content/home.json";

const topics = [
  { page: "papers", icon: BookOpen,
    de: "Positionspapier zur mathematischen Forschung", en: "Position paper on mathematical research" },
  { page: "teaching", icon: BookOpen,
    de: "Positionspapier zum Mathematikstudium", en: "Position paper on mathematics degree programmes" },
  { page: "infrastructure", icon: Server,
    de: "Unser Vorschlag für eine wissenschaftliche KI-Grundversorgung", en: "Our proposal for universal access to AI in research" },
  { page: "resources", icon: CalendarDays,
    de: "Vorträge, Diskussionen und weiterführende Materialien", en: "Talks, discussions and further resources" },
] as const satisfies readonly {page: View; icon: typeof BookOpen; de: string; en: string}[];

export function Landing({ lang }: { lang: Lang }) {
  const link = useSiteLink();
  const de = lang === "de";
  return (
    <>
      <PageHeading
        eyebrow=""
        title={siteTitle[lang]}
        subtitle={<>AI<span className="brand-dot">.</span>MATH</>}
        description={de
          ? "Die Mathematik erlebt einen epochalen Aufbruch. Künstliche Intelligenz eröffnet neue Möglichkeiten, mathematische Zusammenhänge zu entdecken, zu verstehen und gemeinsam zu erforschen."
          : "Mathematics is entering a new era. Artificial intelligence is opening up new ways to discover mathematical connections, understand them and explore them together."}
      />
      <p className="landing-mission">
        {de
          ? "Mit AI.MATH möchten wir die Zukunft der mathematischen Forschung und Ausbildung aktiv mitgestalten und unsere Erfahrungen in die gesellschaftliche und wissenschaftspolitische Diskussion einbringen."
          : "Through AI.MATH, we aim to help shape the future of mathematical research and education and bring our experience to public debate and science policy."}
      </p>
      <div className="discussion-paths landing-paths">
        {topics.map(({page, icon: Icon, ...text}) => (
          <a key={page} href={link(lang, page)}>
            <Icon size={20} aria-hidden="true" />
            <span>
              <strong>{navigationLabels[lang][page]}</strong>
              <small>{text[lang]}</small>
            </span>
            <ArrowRight size={17} aria-hidden="true" />
          </a>
        ))}
      </div>
      <article className="landing-prose landing-background prose" aria-labelledby="initiative-background-title">
        <h2 id="initiative-background-title">{de ? "Warum diese Initiative?" : "Why this initiative?"}</h2>
        {landingText[lang].map((paragraph, i) => (
          <p key={i}>
            {paragraph.split("**").map((part, j) =>
              j % 2 ? <strong key={j}>{part}</strong> : part
            )}
          </p>
        ))}
      </article>
      <section className="landing-prose landing-exchange prose" aria-labelledby="exchange-title">
        <h2 id="exchange-title">{de ? "Mitdiskutieren" : "Join the discussion"}</h2>
        <p>
          {de
            ? "Unsere Positionspapiere entwickeln wir im Austausch mit der mathematischen Gemeinschaft weiter. Wir freuen uns über Kommentare, Hinweise und Erfahrungsberichte im "
            : "We revise our position papers in consultation with the mathematical community. We welcome comments, suggestions and accounts of your experiences in the "}
          <a href={matrixSpaceUrl} target="_blank" rel="noopener noreferrer">
            {de ? "Matrix-Space „Mathematik und KI“" : "“Mathematik und KI” Matrix space"}
          </a>
          {de ? " und im Online-Seminar " : " and at the online seminar "}
          <a href={seminarUrl} target="_blank" rel="noopener noreferrer">
            AI and the Future of Mathematics
          </a>.
        </p>
      </section>
      <p className="discussion-byline" id="people">
        {de ? "Eine Initiative von " : "An initiative by "}
        {initiators.map((p, i) => (
          <span key={p.name}>
            {i > 0 && " · "}
            <a href={p.homepage} target="_blank" rel="noopener noreferrer">
              {p.name}
            </a>
          </span>
        ))}
      </p>
    </>
  );
}
