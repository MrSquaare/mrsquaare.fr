import type { Education } from "../types/education";
import type { Experience } from "../types/experience";
import type { Skill } from "../types/skill";

export const experiences: Experience[] = [
  {
    company: "Sogeti",
    location: "Toulouse, France",
    missions: [],
    startDate: "2023-11",
    technologies: [],
    title: {
      en: "Web developer",
      fr: "Développeur web",
    },
    type: "CONTRACT",
  },
  {
    company: "Bleemeo",
    endDate: "2023-09",
    location: "Toulouse, France",
    missions: [
      {
        en: "Development of web and mobile applications",
        fr: "Développement des applications web et mobile",
      },
      {
        en: "Modernization of the technical stack",
        fr: "Modernisation de la stack technique",
      },
      {
        en: "Addition of new features",
        fr: "Ajout de nouvelles fonctionnalités",
      },
    ],
    startDate: "2021-09",
    technologies: ["JAVASCRIPT", "TYPESCRIPT", "REACT", "REACT_NATIVE"],
    title: {
      en: "Web and mobile developer",
      fr: "Développeur web et mobile",
    },
    type: "APPRENTICESHIP",
  },
  {
    company: "Bleemeo",
    endDate: "2021-07",
    location: "Toulouse, France",
    missions: [
      {
        en: "Development of web and mobile applications",
        fr: "Développement des applications web et mobile",
      },
      {
        en: "Addition of new features",
        fr: "Ajout de nouvelles fonctionnalités",
      },
    ],
    startDate: "2021-04",
    technologies: ["JAVASCRIPT", "TYPESCRIPT", "REACT", "REACT_NATIVE"],
    title: {
      en: "Web and mobile developer",
      fr: "Développeur web et mobile",
    },
    type: "INTERNSHIP",
  },
  {
    company: "Bleemeo",
    endDate: "2019-12",
    location: "Toulouse, France",
    missions: [
      {
        en: "Development of a metrics aggregator",
        fr: "Développement d'un agrégateur de métriques",
      },
      {
        en: "Integration into the existing solution",
        fr: "Intégration dans la solution existante",
      },
    ],
    startDate: "2019-09",
    technologies: ["GO", "CASSANDRA"],
    title: {
      en: "Software developer",
      fr: "Développeur logiciel",
    },
    type: "INTERNSHIP",
  },
];

export const educations: Education[] = [
  {
    endDate: "2023-09",
    location: "Toulouse, France",
    school: "Ynov",
    specialty: {
      en: "Web development",
      fr: "Développement web",
    },
    startDate: "2021-09",
    title: {
      en: "Master's degree in computer science and information systems",
      fr: "Master en informatique et système d'information",
    },
  },
  {
    endDate: "2021-07",
    location: "Toulouse, France",
    school: "Epitech",
    startDate: "2018-09",
    title: {
      en: "Bachelor's degree in information technology",
      fr: "Bachelor en technologies de l'information",
    },
  },
];

export const skills: Skill[] = [
  {
    level: 4,
    technology: "HTML",
  },
  {
    level: 4,
    technology: "CSS",
  },
  {
    level: 4,
    technology: "JAVASCRIPT",
  },
  {
    level: 4,
    technology: "TYPESCRIPT",
  },
  {
    level: 4,
    technology: "REACT",
  },
  {
    level: 4,
    technology: "NEXT_JS",
  },
  {
    level: 3,
    technology: "REMIX",
  },
  {
    level: 2,
    technology: "ASTRO",
  },
  {
    level: 3,
    technology: "SASS",
  },
  {
    level: 4,
    technology: "TAILWIND_CSS",
  },
  {
    level: 3,
    technology: "PANDA_CSS",
  },
  {
    level: 3,
    technology: "REACT_NATIVE",
  },
  {
    level: 3,
    technology: "CAPACITOR",
  },
  {
    level: 3,
    technology: "NODE_JS",
  },
  {
    level: 4,
    technology: "EXPRESS_JS",
  },
  {
    level: 3,
    technology: "FASTIFY",
  },
  {
    level: 3,
    technology: "NEST_JS",
  },
  {
    level: 4,
    technology: "REST",
  },
  {
    level: 3,
    technology: "GRAPHQL",
  },
  {
    level: 2,
    technology: "DART",
  },
  {
    level: 2,
    technology: "FLUTTER",
  },
  {
    level: 4,
    technology: "GIT",
  },
  {
    level: 4,
    technology: "DOCKER",
  },
  {
    level: 3,
    technology: "DEVOPS",
  },
  {
    level: 1,
    technology: "AWS",
  },
];
