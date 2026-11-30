interface IExperience {
  year: number;
  title: string;
  current: boolean;
  corporate: string;
  description: string;
}

export const Experiences: IExperience[] = [
  {
    year: 2026,
    title: "Full Stack Developer",
    current: true,
    corporate: "PT Bank Mandiri (Persero) Tbk.",
    description:
      "As a Full Stack Developer at Bank Mandiri, I build internal web applications and data-driven dashboards with AI integration, using Java and Spring Boot across the full stack. I connect applications to AI services and present AI-generated analysis to end users, supported by unit tests to ensure reliability. I also use Elasticsearch and Kibana to explore operational data and improve dashboard loading performance, and collaborate with the team through Git and Bitbucket, including code reviews via pull requests.",
  },
  {
    year: 2026,
    title: "Software Developer",
    current: false,
    corporate: "Taiwan Mobile",
    description:
      "As a Software Developer at Taiwan Mobile, I developed and maintained internal enterprise web applications using React.js, Spring Boot, and DB2. I took part in legacy system modernization and application rewrite initiatives, analyzing legacy codebases to support migration planning, while handling API integration, feature enhancement, and bug fixing across front-end and back-end systems alongside QA, PM, Infrastructure, and technical leads in Agile teams.",
  },
  {
    year: 2025,
    title: "Mobile Developer",
    current: false,
    corporate: "Telkom Foundation",
    description:
      "As a Mobile Developer at Telkom Foundation, I developed and maintained mobile applications for Telkom Schools using Flutter, and established development standards and starter templates to streamline projects. I collaborated with cross-functional teams to keep design and app functionality consistent, and optimized performance to improve load times and UI/UX responsiveness.",
  },
  {
    year: 2024,
    title: "Front-End Developer",
    current: false,
    corporate: "Telkom Foundation",
    description:
      "As a Front-End Developer at Telkom Foundation, I designed and implemented responsive user interfaces for Telkom Schools' web applications, collaborating with designers and back-end developers on project requirements. I also conducted testing and debugging to improve usability, stability, and performance in an Agile environment.",
  },
  {
    year: 2023,
    title: "Software Engineer",
    current: false,
    corporate: "PT. Akhdani Reka Solusi",
    description:
      "As a Software Engineer at PT. Akhdani Reka Solusi, I developed and maintained software aligned with client goals, conducting code reviews to improve performance. I applied industry best practices to ensure scalability and efficiency, and identified and resolved technical issues.",
  },
];
