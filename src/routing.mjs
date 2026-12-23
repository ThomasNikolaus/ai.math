// Paths are relative to the website's root, not to the domain's root.
// The same generated files therefore work at /ai.math/ and on a custom domain.
export const paths = {
  de: {
    home: "de/",
    papers: "de/forschung/",
    teaching: "de/lehre/",
    resources: "de/links/",
    infrastructure: "de/infrastruktur/",
    horizons: "de/ki-horizonte/",
    imprint: "de/impressum/",
    privacy: "de/datenschutz/",
  },
  en: {
    home: "en/",
    papers: "en/research/",
    teaching: "en/education/",
    resources: "en/resources/",
    infrastructure: "en/infrastructure/",
    horizons: "en/ai-horizons/",
    imprint: "en/legal-notice/",
    privacy: "en/privacy/",
  },
};
export const languagePreferenceKey = "ai-mathematics-language";
export const legacyDiscussionPaths = {
  de: "de/diskussion/",
  en: "en/discussion/",
};
export const legacyQuestionPaths = {
  de: "de/fragen/",
  en: "en/questions/",
};

export function resolveLanguage(explicit, stored, browserLanguage) {
  if (explicit === "de" || explicit === "en") return explicit;
  if (stored === "de" || stored === "en") return stored;
  return /^de(?:-|$)/i.test(browserLanguage || "") ? "de" : "en";
}

export function rootPrefixFor(path) {
  return "../".repeat(path.split("/").filter(Boolean).length) || "./";
}

export function siteLink(rootPrefix, language, view, anchor = "") {
  return rootPrefix + paths[language][view] + (anchor ? "#" + encodeURIComponent(anchor) : "");
}

// Preserve links shared before the move from #/de/papers to real HTML pages.
export function legacyDestination(hash, fallbackLanguage) {
  if (!/^#\//.test(hash)) return null;
  const [rawLanguage, rawView, rawAnchor] = hash.replace(/^#\//, "").split("/");
  const language = resolveLanguage(rawLanguage, fallbackLanguage, "en");
  let view = rawView;
  if (view === "research") view = "papers";
  if (view === "overview") view = "home";
  if (view === "experiences" || view === "discussion" || view === "questions") view = "home";
  if (!Object.hasOwn(paths[language], view)) view = "home";
  return paths[language][view] + (rawAnchor ? "#" + rawAnchor : "");
}
