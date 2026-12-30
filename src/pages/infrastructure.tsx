import { ArrowRight, Printer } from "lucide-react";
import { useSiteLink } from "../components/Layout";
import { MatrixDiscussion } from "../components/MatrixDiscussion";
import { PageHeading } from "../components/PageHeading";
import { Button } from "../components/ui/button";
import { initiators } from "../site";
import type { Lang } from "../types";
import position from "../content/infrastructure.json";

export function Infrastructure({ lang }: { lang: Lang }) {
  const de = lang === "de";
  const link = useSiteLink();
  const copy = position[lang];

  return (
    <>
      <PageHeading eyebrow="" title={copy.title} subtitle={copy.title} />
      <div className="paper-byline">
        {de ? "Von " : "Authors: "}
        {initiators.map((person, i) => (
          <span key={person.name}>
            {i > 0 && " · "}
            <a href={person.homepage} target="_blank" rel="noopener noreferrer">
              {person.name}
            </a>
          </span>
        ))}
      </div>
      <p className="version-date">
        {de ? "Stand: " : "Last updated: "}
        <time dateTime="2026-12-21">{de ? "21. Dezember 2026" : "21 December 2026"}</time>
      </p>
      <div className="paper-toolbar">
        <Button variant="ghost" onClick={() => window.print()}>
          <Printer size={15} aria-hidden="true" />
          {de ? "Drucken / PDF" : "Print / PDF"}
        </Button>
      </div>
      <article className="paper-body infrastructure-body">
        <p id="access">{copy.intro.opening}</p>
        <p>{copy.intro.before}<strong>{copy.intro.emphasis}</strong>{copy.intro.after}</p>
        <section id="tiers">
          <h2>{copy.access}</h2>
          <p>{copy.accessIntro}</p>
          <ol className="access-tiers">
            {copy.tiers.map((tier, i) => (
              <li key={tier.title} id={"tier-" + (i + 1)}>
                <strong>{tier.title}</strong>{" – "}{tier.body}
              </li>
            ))}
          </ol>
          <p id="independence">{copy.operation}</p>
          <p id="protection">{copy.commercial}</p>
          <p>{copy.privacy}</p>
          <p><a href={link(lang, "papers", "principle-5")}>{copy.principles}</a></p>
          <p id="concept">{copy.conclusion}</p>
        </section>
        <div className="technical-background" id="further-reading">
          <p className="principles-label">{copy.further}</p>
          <p>{copy.summary}</p>
          <a className="read-article" href={link(lang, "horizons")}>
            {copy.article} <ArrowRight size={15} aria-hidden="true" />
          </a>
        </div>
      </article>
      <MatrixDiscussion lang={lang} workingDocument={false} />
    </>
  );
}
