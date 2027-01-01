import type { Technology, TechnologyInfo } from "../types/technology";

export const technologiesInfo: Record<Technology, TechnologyInfo> = {
  ASTRO: { icon: "simple-icons:astro", name: "Astro" },
  AWS: { icon: "simple-icons:amazonwebservices", name: "AWS" },
  CAPACITOR: { icon: "simple-icons:capacitor", name: "Capacitor" },
  CASSANDRA: { icon: "simple-icons:cassandra", name: "Cassandra" },
  CSS: { icon: "simple-icons:css3", name: "CSS" },
  DART: { icon: "simple-icons:dart", name: "Dart" },
  DEVOPS: { icon: "mdi:infinity", name: "DevOps" },
  DOCKER: { icon: "simple-icons:docker", name: "Docker" },
  EXPRESS_JS: { icon: "simple-icons:express", name: "Express.js" },
  FASTIFY: { icon: "simple-icons:fastify", name: "Fastify" },
  FLUTTER: { icon: "simple-icons:flutter", name: "Flutter" },
  GIT: { icon: "simple-icons:git", name: "Git" },
  GO: { icon: "simple-icons:go", name: "Go" },
  GRAPHQL: { icon: "simple-icons:graphql", name: "GraphQL" },
  HTML: { icon: "simple-icons:html5", name: "HTML" },
  JAVASCRIPT: {
    icon: "simple-icons:javascript",
    name: "JavaScript",
  },
  NEST_JS: { icon: "simple-icons:nestjs", name: "Nest.js" },
  NEXT_JS: { icon: "simple-icons:nextdotjs", name: "Next.js" },
  NODE_JS: { icon: "simple-icons:nodedotjs", name: "Node.js" },
  PANDA_CSS: { icon: "mdi:panda", name: "Panda CSS" },
  PROMETHEUS: {
    icon: "simple-icons:prometheus",
    name: "Prometheus",
  },
  REACT: { icon: "simple-icons:react", name: "React" },
  REACT_NATIVE: {
    icon: "simple-icons:react",
    name: "React Native",
  },
  REMIX: { icon: "simple-icons:remix", name: "Remix" },
  REST: { icon: "dashicons:rest-api", name: "REST" },
  SASS: { icon: "simple-icons:sass", name: "Sass" },
  TAILWIND_CSS: {
    icon: "simple-icons:tailwindcss",
    name: "Tailwind CSS",
  },
  TYPESCRIPT: {
    icon: "simple-icons:typescript",
    name: "TypeScript",
  },
};
