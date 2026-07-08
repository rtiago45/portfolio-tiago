import type { Dictionary } from "./types";

export const en: Dictionary = {
  meta: {
    title: "Tiago Rodrigues — Software Engineer",
    description:
      "Software engineer focused on backend, architecture, cloud and observability. São Paulo, Brazil.",
  },
  nav: [
    { label: "about", href: "#about" },
    { label: "experience", href: "#experience" },
    { label: "stack", href: "#stack" },
    { label: "principles", href: "#principles" },
    { label: "contact", href: "#contact" },
  ],
  hero: {
    status: "operational",
    name: "Tiago Rodrigues",
    role: "Software Engineer",
    tagline:
      "I build and operate the systems nobody sees — APIs, integrations and pipelines that have to work at 3 a.m.",
    meta: [
      "São Paulo, BR · UTC-3",
      "backend · cloud · observability",
      "AWS Certified Cloud Practitioner",
    ],
  },
  about: {
    label: "span 02 · handler",
    title: "About",
    paragraphs: [
      "I'm a software engineer focused on the backend: Kotlin, Java, Spring and Quarkus services powering credit journeys at institutions like Itaú and Equifax. I like the side of software that doesn't show — well-defined API contracts, integrations that don't break, and systems that explain themselves when something goes wrong.",
      "What drives me is the distance between \"works on my machine\" and \"runs well in production\". That's where architecture, observability and the hard decisions live — and that's where I chose to work.",
    ],
  },
  experience: {
    label: "span 03 · pipeline",
    title: "Experience",
    roles: [
      {
        company: "Itaú Unibanco",
        role: "Software Engineer",
        period: "Apr 2025 — present",
        summary:
          "Technical reference for the payroll-loan portability, retention and refinancing journeys at Latin America's largest private bank.",
        highlights: [
          "Evolved the portability and retention journeys across the Manager and App channels — including replacing the legacy system with a new experience that cut the flow from ~30 to 5 clicks.",
          "Built the refinancing journey from the ground up: technical design, flow definition, BFF creation and the endpoints behind the 1-Click Offer.",
          "Defined backend/frontend contracts, drove architecture decisions and planned a gradual rollout behind feature flags.",
          "REST APIs in Kotlin and Java with Spring Boot — microservices, BFF pattern and Clean Architecture, with 90%+ test coverage, code reviews and technical support to the team.",
          "AWS infrastructure: API Gateway configured through OpenAPI contracts, secrets management, and observability with Datadog, CloudWatch and Splunk.",
        ],
      },
      {
        company: "Equifax | BoaVista",
        role: "Software Engineer",
        period: "Sep 2024 — Apr 2025",
        summary:
          "Backend for credit data products at one of Brazil's largest credit bureaus.",
        highlights: [
          "Java services with Spring and Quarkus, applying DDD, Clean Architecture, Design Patterns and TDD.",
          "Workloads on GCP: Bigtable, BigQuery, Buckets and Redis.",
          "Log analysis with Splunk and API monitoring with Dynatrace.",
        ],
      },
      {
        company: "Minsait",
        role: "Systems Analyst",
        period: "May 2023 — Sep 2024",
        summary: "Evolution of large-scale telecom systems (VIVO).",
        highlights: [
          "Delivered features and performance optimizations across Java and SQL microservices.",
          "Managed CI/CD pipelines on Azure Repos, monthly release windows and root cause analyses (RCA).",
        ],
      },
      {
        company: "Minsait",
        role: "Junior System Engineer",
        period: "Oct 2021 — Apr 2023",
        summary: "Support and integration of mission-critical telecom systems.",
        highlights: [
          "Supported and maintained critical systems, integrating SOAP-based microservices.",
          "Wrote and tuned SQL for SLA-sensitive tickets and troubleshooting on Linux.",
        ],
      },
    ],
  },
  credentials: {
    title: "education & certifications",
    items: [
      {
        name: "AWS Certified Cloud Practitioner",
        org: "Amazon Web Services",
        period: "2024 — 2027",
      },
      {
        name: "Associate degree, Systems Analysis and Development",
        org: "FIAP",
        period: "2021 — 2023",
      },
    ],
  },
  stack: {
    label: "span 04 · runtime",
    title: "Stack",
    layers: [
      {
        name: "runtime",
        items: ["Kotlin", "Java", "Spring Boot", "Quarkus"],
        note: "Services and APIs designed for concurrency, resilience and clear contracts.",
      },
      {
        name: "data",
        items: [
          "PostgreSQL",
          "MySQL",
          "DynamoDB",
          "Bigtable",
          "BigQuery",
          "Redis",
        ],
        note: "Relational and NoSQL, caching and analytics — the right data in the right place.",
      },
      {
        name: "cloud",
        items: ["AWS", "GCP"],
        note: "Cloud-native architectures, with resilience and cost as design requirements.",
      },
      {
        name: "delivery",
        items: ["Terraform", "Docker", "GitHub Actions", "Jenkins", "Azure DevOps"],
        note: "Infrastructure as code and small, frequent, reversible releases — behind feature flags when the risk calls for it.",
      },
      {
        name: "observability",
        items: ["Datadog", "Splunk", "CloudWatch", "Dynatrace"],
        note: "Systems that tell you what's happening before users notice.",
      },
    ],
  },
  principles: {
    label: "span 05 · slo",
    title: "Principles",
    items: [
      {
        name: "reliability",
        text: "Software isn't done when it compiles; it's done when it runs well in production — including on the bad days.",
      },
      {
        name: "observability",
        text: "If you can't measure it, you can't defend it. Instrumentation isn't an extra — it ships with the feature.",
      },
      {
        name: "simplicity",
        text: "The simplest solution that solves the problem wins. Complexity charges interest, every month.",
      },
      {
        name: "ownership",
        text: "From design to incident: you build it, you run it. That's what keeps technical decisions honest.",
      },
    ],
  },
  contact: {
    label: "span 06 · response",
    title: "Contact",
    status: "200 OK · connection open",
    lead: "Open to good conversations about engineering, architecture and new opportunities.",
    copyHint: "copy e-mail",
    copied: "202 Accepted · copied",
  },
  footer: "built with Claude · no trackers · São Paulo",
};
