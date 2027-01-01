import type { LanguageString } from "./i18n";
import type { Technology } from "./technology";

export type ExperienceType = "APPRENTICESHIP" | "CONTRACT" | "INTERNSHIP";

export type Experience = {
  company: LanguageString;
  endDate?: string;
  location: LanguageString;
  missions: LanguageString[];
  startDate: string;
  technologies: Technology[];
  title: LanguageString;
  type: ExperienceType;
};
