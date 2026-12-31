import { computed, ref } from 'vue'

export type Locale = 'pt' | 'en'
const locale = ref<Locale>((localStorage.getItem('marcio-locale') as Locale) || 'pt')
export const professionalTitle = 'AI Engineer · Software Engineer'
const heroStack = ['Claude · OpenAI', 'PHP · Laravel', 'Node.js · NestJS · TypeScript', 'PostgreSQL · pgvector · Redis', 'Vue.js']

const ui = {
  pt: {
    navAbout: 'Sobre',
    navProjects: 'Projetos',
    navLab: 'IA na prática',
    navExperience: 'Experiência',
    navLearning: 'Aprendizado',
    navContact: 'Contato',
    heroEyebrow: `${professionalTitle} · Full Stack · Backend · Arquitetura`,
    heroTitle: 'IA para análise de vendas e atendimento.',
    heroDescription: 'Sou Marcio Satin. No Grupo DBM, criei um chat com Claude para consultar dados de vendas em linguagem natural. Também desenvolvo um painel de agentes para WhatsApp com RAG e ferramentas MCP.',
    heroPrimary: 'Explorar IA na prática',
    heroSecondary: 'Abrir terminal',
    sectionProjects: 'Projetos selecionados',
    sectionProjectsLead: 'Do chat de vendas ao painel de agentes, veja as decisões técnicas por trás de cada projeto.',
    sectionExperience: 'Da web à engenharia de IA',
    sectionExperienceLead: 'Trabalho com sistemas web desde 2012. Na DBM, passei a projetar serviços que hoje alimentam relatórios e conversas com IA.',
    sectionLearning: 'Aprendizado contínuo',
    sectionLearningLead: 'Cursos, mentorias e projetos de estudo em IA e arquitetura de software.',
    learningTypes: { mentorship: 'Mentoria', course: 'Curso', community: 'Comunidade' },
    sectionLab: 'IA na prática',
    sectionLabLead: 'Veja como cada sistema chega à resposta. As conversas abaixo usam dados fictícios.',
    sectionContact: 'Vamos conversar',
    contactLead: 'Busco oportunidades como AI Engineer, Senior Software Engineer ou Senior Backend Engineer, com foco em produtos de dados, agentes de IA e arquitetura de sistemas.',
    terminalHint: 'Pressione ~ ou Ctrl+K para abrir o terminal',
    matrixBadge: '14 anos em desenvolvimento web',
    aboutCardTitle: 'Como trabalho com IA',
    aboutCardBody: 'No BI, separo a interpretação da pergunta da execução da consulta. O modelo escolhe uma ferramenta e o backend aplica as regras de acesso. Também uso especificações para orientar o Claude Code e o OpenAI Codex na implementação, nos testes e na revisão de código.',
    aboutFocusLabel: 'Áreas de atuação',
    aboutFocus: ['LLMs e chamadas de ferramentas com Claude e OpenAI', 'RAG com embeddings, pgvector e Qdrant', 'Model Context Protocol (MCP) e orquestração de agentes', 'APIs REST, sistemas multi-tenant e observabilidade'],
    experiencePeriod: 'Abr/2013 — atual',
    experienceIntro: 'Projetei e desenvolvi a plataforma de Business Intelligence (BI) do Grupo DBM. Integrei o Claude aos serviços dos relatórios para que as equipes possam comparar períodos, identificar os produtos mais vendidos e consultar o histórico de compras de cada cliente.',
    stageLabel: 'Evolução',
    previousRoleLabel: 'Início da carreira',
    previousRolePeriod: 'Ago/2012 — abr/2013',
    previousRoleDescription: 'Desenvolvimento e implantação de sistemas web com PHP, MySQL, JavaScript e jQuery.',
    educationLabel: 'Formação',
    educationDescription: 'Graduação em Análise e Desenvolvimento de Sistemas (2008) e pós-graduação em Desenvolvimento de Sistemas para Internet (2010).',
    projectOpen: 'Ver detalhes',
    projectClose: 'Fechar',
    question: 'Pergunta. ',
    answer: 'Resposta. ',
    howItWorks: 'Como a resposta é gerada',
    projectDetails: 'Ver detalhes do projeto',
    projectHighlights: 'Decisões técnicas',
    heroJourneyLabel: 'Áreas de atuação',
    heroJourney: ['BI com Claude e chamadas de ferramentas', 'Agentes de IA com RAG e MCP', 'Backend e arquitetura de sistemas'],
    heroStackLabel: 'Tecnologias',
    heroStack,
    portraitAlt: 'Retrato de Marcio Satin',
    portraitLabel: 'Por trás do código',
    portraitRole: professionalTitle,
    ctaEmail: 'Copiar e-mail',
    copied: 'Copiado!',
    footer: 'Construído com Vue 3, TypeScript, Vite e Tailwind CSS.'
  },
  en: {
    navAbout: 'About',
    navProjects: 'Projects',
    navLab: 'Applied AI',
    navExperience: 'Experience',
    navLearning: 'Learning',
    navContact: 'Contact',
    heroEyebrow: `${professionalTitle} · Full Stack · Backend · Architecture`,
    heroTitle: 'AI for sales analytics and customer support.',
    heroDescription: 'I’m Marcio Satin. At Grupo DBM, I built a chat interface with Claude so teams can ask questions about sales in plain language. I also work on a WhatsApp agent dashboard with RAG and MCP tools.',
    heroPrimary: 'Explore applied AI',
    heroSecondary: 'Open terminal',
    sectionProjects: 'Selected work',
    sectionProjectsLead: 'Explore the engineering decisions behind the sales assistant, the agent dashboard and my other projects.',
    sectionExperience: 'From web development to AI engineering',
    sectionExperienceLead: 'I’ve worked on web systems since 2012. At DBM, I went on to design services that now power both reports and AI conversations.',
    sectionLearning: 'Continuous learning',
    sectionLearningLead: 'Courses, mentorships and hands-on studies in AI and software architecture.',
    learningTypes: { mentorship: 'Mentorship', course: 'Course', community: 'Community' },
    sectionLab: 'Applied AI',
    sectionLabLead: 'See how each system produces an answer. These sample conversations use fictional data.',
    sectionContact: 'Let’s talk',
    contactLead: 'I’m looking for AI Engineer, Senior Software Engineer or Senior Backend Engineer roles focused on data products, AI agents and system design.',
    terminalHint: 'Press ~ or Ctrl+K to open the terminal',
    matrixBadge: '14 years in web development',
    aboutCardTitle: 'How I work with AI',
    aboutCardBody: 'In the BI platform, I separate interpreting a question from running a query. The model picks a tool and the backend enforces access rules. I also use specifications to guide Claude Code and OpenAI Codex through implementation, testing and code review.',
    aboutFocusLabel: 'Areas of work',
    aboutFocus: ['LLMs and tool calling with Claude and OpenAI', 'RAG with embeddings, pgvector and Qdrant', 'Model Context Protocol (MCP) and agent orchestration', 'REST APIs, multi-tenant systems and observability'],
    experiencePeriod: 'Apr 2013 — present',
    experienceIntro: 'I designed and built Grupo DBM’s Business Intelligence (BI) platform. I connected Claude to its reporting services so teams can compare periods, find top-selling products and review each customer’s purchase history.',
    stageLabel: 'Growth',
    previousRoleLabel: 'Early career',
    previousRolePeriod: 'Aug 2012 — Apr 2013',
    previousRoleDescription: 'Developed and deployed web systems with PHP, MySQL, JavaScript and jQuery.',
    educationLabel: 'Education',
    educationDescription: 'Degree in Systems Analysis and Development (2008) and postgraduate degree in Internet Systems Development (2010).',
    projectOpen: 'View details',
    projectClose: 'Close',
    question: 'Question. ',
    answer: 'Answer. ',
    howItWorks: 'How the system answers',
    projectDetails: 'View project details',
    projectHighlights: 'Engineering decisions',
    heroJourneyLabel: 'Focus areas',
    heroJourney: ['BI with Claude and tool calling', 'AI agents with RAG and MCP', 'Backend and system design'],
    heroStackLabel: 'Technologies',
    heroStack,
    portraitAlt: 'Portrait of Marcio Satin',
    portraitLabel: 'Behind the code',
    portraitRole: professionalTitle,
    ctaEmail: 'Copy email',
    copied: 'Copied!',
    footer: 'Built with Vue 3, TypeScript, Vite and Tailwind CSS.'
  }
}

export function useLocale() {
  const setLocale = (next: Locale) => {
    locale.value = next
    localStorage.setItem('marcio-locale', next)
    document.documentElement.lang = next === 'pt' ? 'pt-BR' : 'en'
  }

  return {
    locale,
    setLocale,
    ui: computed(() => ui[locale.value])
  }
}
