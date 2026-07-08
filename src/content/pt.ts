import type { Dictionary } from "./types";

export const pt: Dictionary = {
  meta: {
    title: "Tiago Rodrigues — Software Engineer",
    description:
      "Engenheiro de software focado em backend, arquitetura, cloud e observabilidade. São Paulo, Brasil.",
  },
  nav: [
    { label: "sobre", href: "#about" },
    { label: "experiência", href: "#experience" },
    { label: "stack", href: "#stack" },
    { label: "princípios", href: "#principles" },
    { label: "contato", href: "#contact" },
  ],
  hero: {
    status: "operational",
    name: "Tiago Rodrigues",
    role: "Software Engineer",
    tagline:
      "Construo e opero os sistemas que ninguém vê — APIs, integrações e pipelines que precisam funcionar às 3 da manhã.",
    meta: [
      "São Paulo, BR · UTC-3",
      "backend · cloud · observability",
      "AWS Certified Cloud Practitioner",
    ],
  },
  about: {
    label: "span 02 · handler",
    title: "Sobre",
    paragraphs: [
      "Sou engenheiro de software com foco em backend: serviços em Kotlin, Java, Spring e Quarkus que sustentam jornadas de crédito em instituições como Itaú e Equifax. Gosto do lado do software que não aparece — contratos de API bem definidos, integrações que não quebram e sistemas que se explicam quando algo dá errado.",
      "O que me move é a distância entre \"funciona na minha máquina\" e \"opera bem em produção\". É nela que moram arquitetura, observabilidade e as decisões difíceis — e é nela que eu escolhi trabalhar.",
    ],
  },
  experience: {
    label: "span 03 · pipeline",
    title: "Experiência",
    roles: [
      {
        company: "Itaú Unibanco",
        role: "Engenheiro de Software",
        period: "abr 2025 — presente",
        summary:
          "Referência técnica nas jornadas de portabilidade, retenção e refinanciamento de crédito consignado no maior banco privado da América Latina.",
        highlights: [
          "Evolução das jornadas de portabilidade e retenção de consignado nos canais Gerente e App — incluindo a substituição do sistema legado por uma experiência que reduziu o fluxo de ~30 para 5 cliques.",
          "Construção da jornada de refinanciamento desde o início: desenho técnico, definição do fluxo, criação do BFF e endpoints que viabilizaram a Oferta em 1 Clique.",
          "Definição de contratos entre backend e frontend, decisões de arquitetura e rollout gradual da solução com feature flags.",
          "APIs REST em Kotlin e Java com Spring Boot — microsserviços, padrão BFF e Clean Architecture, com cobertura de testes acima de 90%, code reviews e apoio técnico ao time.",
          "Infraestrutura na AWS: API Gateway configurado via contratos OpenAPI, gestão de secrets e observabilidade com Datadog, CloudWatch e Splunk.",
        ],
      },
      {
        company: "Equifax | BoaVista",
        role: "Engenheiro de Software",
        period: "set 2024 — abr 2025",
        summary:
          "Backend de produtos de dados de crédito em um dos maiores birôs do Brasil.",
        highlights: [
          "Serviços em Java com Spring e Quarkus, aplicando DDD, Clean Architecture, Design Patterns e TDD.",
          "Workloads na GCP: Bigtable, BigQuery, Buckets e Redis.",
          "Análise de logs com Splunk e monitoramento de APIs com Dynatrace.",
        ],
      },
      {
        company: "Minsait",
        role: "Systems Analyst",
        period: "mai 2023 — set 2024",
        summary: "Evolução de sistemas de telecom de grande escala (VIVO).",
        highlights: [
          "Entrega de features e otimizações de performance em microsserviços Java e SQL.",
          "Gestão de pipelines de CI/CD via Azure Repos, janelas mensais de release e análises de causa raiz (RCA).",
        ],
      },
      {
        company: "Minsait",
        role: "Junior System Engineer",
        period: "out 2021 — abr 2023",
        summary: "Sustentação e integração de sistemas críticos de telecom.",
        highlights: [
          "Suporte e manutenção de sistemas críticos, integrando microsserviços baseados em SOAP.",
          "Criação e otimização de SQL para tickets sensíveis a SLA e troubleshooting em Linux.",
        ],
      },
    ],
  },
  credentials: {
    title: "formação & certificações",
    items: [
      {
        name: "AWS Certified Cloud Practitioner",
        org: "Amazon Web Services",
        period: "2024 — 2027",
      },
      {
        name: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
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
        note: "Serviços e APIs desenhados para concorrência, resiliência e contratos claros.",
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
        note: "Relacional e NoSQL, cache e analytics — o dado certo no lugar certo.",
      },
      {
        name: "cloud",
        items: ["AWS", "GCP"],
        note: "Arquiteturas nativas de nuvem, com resiliência e custo como requisitos de projeto.",
      },
      {
        name: "delivery",
        items: ["Terraform", "Docker", "GitHub Actions", "Jenkins", "Azure DevOps"],
        note: "Infraestrutura como código e entregas pequenas, frequentes e reversíveis — atrás de feature flags quando o risco pede.",
      },
      {
        name: "observability",
        items: ["Datadog", "Splunk", "CloudWatch", "Dynatrace"],
        note: "Sistemas que contam o que está acontecendo antes do usuário perceber.",
      },
    ],
  },
  principles: {
    label: "span 05 · slo",
    title: "Princípios",
    items: [
      {
        name: "reliability",
        text: "Software não está pronto quando compila; está pronto quando opera bem em produção, inclusive nos dias ruins.",
      },
      {
        name: "observability",
        text: "Se não dá para medir, não dá para defender. Instrumentação não é extra — faz parte da entrega.",
      },
      {
        name: "simplicity",
        text: "A solução mais simples que resolve o problema vence. Complexidade se paga com juros, todo mês.",
      },
      {
        name: "ownership",
        text: "Do design ao incidente: quem constrói, opera. É assim que decisões técnicas ficam honestas.",
      },
    ],
  },
  contact: {
    label: "span 06 · response",
    title: "Contato",
    status: "200 OK · connection open",
    lead: "Aberto a boas conversas sobre engenharia, arquitetura e novas oportunidades.",
    copyHint: "copiar e-mail",
    copied: "202 Accepted · copiado",
  },
  footer: "feito com Claude · sem trackers · São Paulo",
};
