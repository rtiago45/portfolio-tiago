export interface Role {
  company: string;
  role: string;
  period: string;
  summary: string;
  highlights: string[];
}

export interface StackLayer {
  name: string;
  items: string[];
  note: string;
}

export interface Principle {
  name: string;
  text: string;
}

export interface Dictionary {
  meta: {
    title: string;
    description: string;
  };
  nav: { label: string; href: string }[];
  hero: {
    status: string;
    name: string;
    role: string;
    tagline: string;
    meta: string[];
  };
  about: {
    label: string;
    title: string;
    paragraphs: string[];
  };
  experience: {
    label: string;
    title: string;
    roles: Role[];
  };
  stack: {
    label: string;
    title: string;
    layers: StackLayer[];
  };
  principles: {
    label: string;
    title: string;
    items: Principle[];
  };
  credentials: {
    title: string;
    items: { name: string; org: string; period: string }[];
  };
  contact: {
    label: string;
    title: string;
    status: string;
    lead: string;
    copyHint: string;
    copied: string;
  };
  footer: string;
}
