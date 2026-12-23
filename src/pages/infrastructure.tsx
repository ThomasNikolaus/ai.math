import { ArrowRight, Printer } from "lucide-react";
import { useSiteLink } from "../components/Layout";
import { MatrixDiscussion } from "../components/MatrixDiscussion";
import { PageHeading } from "../components/PageHeading";
import { PaperIndex } from "../components/PaperIndex";
import { Button } from "../components/ui/button";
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
        {de ? "Ein Vorschlag der Initiative AI.MATH" : "A proposal by the AI.MATH initiative"}
      </div>
      <p className="version-date">
        {de ? "Entwurf vom " : "Draft of "}
        <time dateTime="2026-12-21">{de ? "21. Dezember 2026" : "21 December 2026"}</time>
      </p>
      <div className="paper-toolbar">
        <Button variant="ghost" onClick={() => window.print()}>
          <Printer size={15} aria-hidden="true" />
          {de ? "Drucken / PDF" : "Print / PDF"}
        </Button>
      </div>
      <div className="paper-layout">
        <PaperIndex lang={lang} label={de ? "Im Papier" : "In this paper"}>
          <a href="#access">{copy.introTitle}</a>
          <a href="#tiers">{copy.access}</a>
          <a href="#independence">{copy.independence}</a>
          <a href="#protection">{copy.protection}</a>
          <a href="#concept">{copy.concept}</a>
          <a className="article-reference" href={link(lang,"horizons")}>
            {copy.article} <ArrowRight size={15} aria-hidden="true" />
          </a>
        </PaperIndex>
        <article className="paper-body infrastructure-body">
          <section id="access">
            <h2>{copy.introTitle}</h2>
            <p>{copy.intro.opening}</p>
            <p>{copy.intro.before}<strong>{copy.intro.emphasis}</strong>{copy.intro.after}</p>
          </section>
          <section id="tiers">
            <h2>{copy.access}</h2>
            <p>{copy.accessIntro}</p>
            {copy.tiers.map((tier, i) => (
              <section className="principle" key={tier.title} id={"tier-" + (i + 1)}>
                <h3><span className="principle-number">0{i + 1}</span>{tier.title}</h3>
                <p>{tier.body}</p>
              </section>
            ))}
          </section>
          <section id="independence">
            <h2>{copy.independence}</h2>
            <p>{copy.operation}</p>
          </section>
          <section id="protection">
            <h2>{copy.protection}</h2>
            <p>{copy.commercial}</p>
            <p>{copy.privacy}</p>
            <p><a href={link(lang,"papers","principle-5")}>{copy.principles}</a></p>
          </section>
          <section id="concept">
            <h2>{copy.concept}</h2>
            <p>{copy.conclusion}</p>
          </section>
          <section className="technical-background" id="further-reading">
            <p className="principles-label">{copy.further}</p>
            <h2><a href={link(lang, "horizons")}>{copy.article}</a></h2>
            <p>{copy.summary}</p>
            <a className="read-article" href={link(lang, "horizons")}>
              {de ? "Zum Beitrag von Thomas Kahle" : "Read Thomas Kahle’s article"}
              <ArrowRight size={17} aria-hidden="true" />
            </a>
          </section>
        </article>
      </div>
      <MatrixDiscussion lang={lang} />
    </>
  );
}
