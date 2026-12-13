export type Lang = 'de' | 'en' | 'ru' | 'uk';

interface Step { title: string; text: string; alt: string }
interface KV { k: string; v: string }
interface Exhibit {
  kicker: string;
  title: string;
  context: string;
  date: string;
  methods: string;
  tools: string;
  intro: string;
}

export interface Dict {
  htmlLang: string;
  langName: string;
  name: [string, string];
  meta: { title: string; description: string };
  ui: {
    skip: string;
    menu: string;
    language: string;
    brandSub: string;
    nav: { exhibits: string; path: string; about: string; contact: string; media: string };
    toProject: string;
    step: string;
    figure: string;
    backToTop: string;
  };
  hero: {
    kicker: string;
    role: string;
    lead: string;
    pause: string;
    play: string;
    stagesLabel: string;
    scrollHint: string;
    source: string;
    stages: { title: string; text: string; alt: string }[];
  };
  intro: {
    label: string;
    heading: string;
    paragraphs: string[];
    portraitAlt: string;
    portraitCaption: string;
    facts: KV[];
  };
  exhibits: {
    label: string;
    heading: string;
    keys: { context: string; date: string; methods: string; tools: string };
    resultLabel: string;
    gyroid: Exhibit & { steps: Step[]; result: string };
    werkstoff: Exhibit & { steps: Step[]; result: string; seminar: string };
    korrosion: Exhibit & {
      assemblyTitle: string;
      assembly: { text: string; alt: string }[];
      figures: Record<'refractometer' | 'faraday', { text: string; alt: string }>;
      chart: {
        title: string;
        note: string;
        x: string;
        y: string;
        series: Record<'s304' | 'dc04' | 'dx56', string>;
        desc: string;
      };
      findings: string[];
    };
  };
  path: {
    label: string;
    heading: string;
    items: { date: string; org: string; role: string; text: string; link?: 'gyroid' | 'werkstoff' | 'korrosion' }[];
  };
  about: {
    label: string;
    heading: string;
    text: string;
    media: { date: string; text: string }[];
    toolsLabel: string;
    tools: KV[];
  };
  contact: { label: string; heading: string; email: string; location: string };
  footer: { note: string };
  mediaPage: { title: string; heading: string; intro: string };
}
