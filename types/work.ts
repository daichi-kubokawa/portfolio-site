export type WorkTitleFont = "sans" | "en";

export type WorkTextValue = {
  text: string;
  font?: WorkTitleFont;
  href?: string;
};

export type WorkLink = {
  label: string;
  href: string;
};

export type WorkFeatured = {
  text: string;
  links: WorkLink[];
};

export type WorkContentText = {
  type: "text";
  label?: string;
  title: string;
  titleFont?: WorkTitleFont;
  body: string;
  links?: (WorkLink & { appearance?: "text" })[];
};

export type WorkContentImage = {
  type: "image";
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
};

export type WorkContentFigma = {
  type: "figma";
  label?: string;
  title: string;
  titleFont?: WorkTitleFont;
  body?: string;
  href: string;
  device: "mobile" | "desktop";
};

export type WorkContent = WorkContentText | WorkContentImage | WorkContentFigma;

export type WorkSummary = {
  challenge: string;
  solution: string[];
  role: WorkTextValue;
  time: WorkTextValue;
  tools: WorkTextValue[];
  type?: WorkTextValue;
  award?: WorkTextValue;
  featured?: WorkFeatured;
  links?: WorkLink[];
};

export type Work = {
  slug: string;
  title: string;
  titleFont?: WorkTitleFont;
  category: string;
  description: string;
  thumbnail?: string;
  heroImage?: string;
  cardAward?: string;
  summary?: WorkSummary;
  content: WorkContent[];
};
