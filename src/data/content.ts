export type ProjectItem = {
  slug: string
  title: { pt: string; en: string }
  subtitle: { pt: string; en: string }
  description: { pt: string; en: string }
  contribution: { pt: string; en: string }
  stack: string[]
  highlights: { pt: string[]; en: string[] }
}

export const biProject: ProjectItem = {
  slug: 'bi',
  title: { pt: 'Business Intelligence com Claude', en: 'Business Intelligence with Claude' },
  subtitle: {
    pt: 'No chat do Grupo DBM, as equipes comparam vendas, cruzam dados de clientes e produtos e consultam o histórico de compras em português.',
    en: 'Grupo DBM’s chat lets teams compare sales, explore customer and product data, and look up purchase history in Portuguese.'
  },
  contribution: {
    pt: 'Integrei o Claude ao BI com 18 ferramentas de leitura. Estou desenvolvendo a integração via MCP para outros assistentes.',
    en: 'I connected Claude to the BI platform through 18 read-only tools. I’m developing an MCP integration for other assistants.'
  },
  description: {
    pt: 'Projetei e desenvolvi o BI do Grupo DBM. Para que uma pergunta como “Quais produtos venderam mais no último trimestre?” siga as mesmas regras dos relatórios, reutilizei no chat os serviços que já fazem essas consultas.',
    en: 'I designed and built Grupo DBM’s BI platform. To make questions like “Which products sold the most last quarter?” follow the same rules as the reports, I reused the reporting services in the chat.'
  },
  stack: ['Claude (Anthropic)', 'Tool calling', 'Laravel', 'PostgreSQL', 'Redis', 'TypeScript', 'Vue.js'],
  highlights: {
    pt: [
      'O Claude escolhe a ferramenta. O backend valida os parâmetros e as permissões da empresa e do usuário antes de consultar os dados.',
      'Limitei o tempo e o volume das consultas no PostgreSQL e mascarei dados pessoais.',
      'Defini limites diários de tokens por usuário e empresa. Na mesma interação, reaproveito o resultado de chamadas idênticas.',
      'Criei 30 cenários com um modelo simulado. Em 22, verifico a execução de ferramentas. Nos outros 8, verifico a recusa de pedidos fora do escopo.',
      'Registro as chamadas para auditoria e acompanho latência p95, taxa de erro e volume por ferramenta.',
      'A integração com o Model Context Protocol (MCP) está em desenvolvimento e vai aplicar as mesmas regras de acesso aos demais assistentes.'
    ],
    en: [
      'Claude chooses a tool. The backend checks parameters and company and user permissions before querying data.',
      'I capped query duration and result size in PostgreSQL and masked personal data.',
      'I set daily token limits per user and company and reuse identical tool results within each interaction.',
      'I wrote 30 test scenarios with a mock model. Of these, 22 check tool execution and 8 check refusal of out-of-scope requests.',
      'I log calls for auditing and track p95 latency, error rates and call volume for each tool.',
      'The Model Context Protocol (MCP) integration is in development. It will enforce the same access rules for other assistants.'
    ]
  }
}

export const agentProject: ProjectItem = {
  slug: 'agents',
  title: { pt: 'Painel de agentes de IA', en: 'AI agent dashboard' },
  subtitle: {
    pt: 'Equipes configuram agentes para WhatsApp, testam instruções em conversas simuladas e assumem o atendimento quando necessário.',
    en: 'Teams configure WhatsApp agents, test instructions in simulated conversations and take over when needed.'
  },
  contribution: {
    pt: 'Desenvolvo o backend que combina a base de conhecimento de cada agente, a memória da conversa e ferramentas externas via MCP.',
    en: 'I develop the backend that combines each agent’s knowledge base, conversation memory and external tools via MCP.'
  },
  description: {
    pt: 'O painel reúne os agentes de IA e a caixa de entrada da equipe. Cada agente tem instruções, modelo e fontes próprios. Antes de publicar uma mudança, a equipe pode comparar o rascunho com a versão ativa sem enviar mensagens pelo WhatsApp.',
    en: 'The dashboard brings AI agents and the team inbox together. Each agent has its own instructions, model and sources. Teams can compare draft instructions with the active version without sending WhatsApp messages.'
  },
  stack: ['Node.js', 'TypeScript', 'Express', 'OpenAI', 'PostgreSQL', 'pgvector', 'RAG', 'MCP'],
  highlights: {
    pt: [
      'No fluxo RAG, divido arquivos PDF, DOCX e TXT em trechos sobrepostos. A busca com pgvector recupera até cinco trechos da base do agente usando embeddings da OpenAI.',
      'Cada agente só recebe as ferramentas MCP habilitadas para ele. Se a definição de uma ferramenta mudar, a equipe precisa aprová-la novamente.',
      'O atendimento permite até duas chamadas MCP por mensagem. Registro o resultado operacional e a duração, sem armazenar os argumentos nem o conteúdo retornado no histórico de chamadas.',
      'Na memória inteligente, um processo em segundo plano resume preferências, decisões e pendências com referência às mensagens originais.',
      'Regras por palavra-chave ou intenção encaminham a conversa a outro agente ou a uma pessoa. O simulador usa os documentos, sem acionar ferramentas externas.'
    ],
    en: [
      'For RAG, I split PDF, DOCX and TXT files into overlapping passages. Using OpenAI embeddings, pgvector retrieves up to five passages from the agent’s own sources.',
      'Each agent only gets its enabled MCP tools. Changes to a tool definition require fresh approval.',
      'Live conversations allow up to two MCP calls per message. I log status and duration without saving arguments or returned content in the call history.',
      'In smart memory mode, a background process summarizes preferences, decisions and open issues with references to the original messages.',
      'Keyword or intent rules route a conversation to another agent or a person. The simulator uses the documents without invoking external tools.'
    ]
  }
}

export const ragStudy: ProjectItem = {
  slug: 'rag',
  title: { pt: 'RAG em PDFs', en: 'RAG for PDFs' },
  subtitle: {
    pt: 'Projeto de estudo em que cada resposta aponta as páginas do PDF que o leitor pode consultar para conferir a informação.',
    en: 'A study project where answers point readers to the PDF pages they can use to verify the information.'
  },
  contribution: {
    pt: 'Na API de estudo, uso LangChain e Qdrant para encontrar os trechos relevantes antes de gerar a resposta.',
    en: 'In this experimental API, I use LangChain and Qdrant to find relevant passages before generating an answer.'
  },
  description: {
    pt: 'Estudo geração aumentada por recuperação (RAG) em uma API com Node.js e TypeScript. O objetivo é responder a perguntas sobre um documento e manter a referência à página que sustenta a resposta.',
    en: 'I study retrieval-augmented generation (RAG) in a Node.js and TypeScript API. The goal is to answer document questions while retaining a reference to the page supporting each answer.'
  },
  stack: ['Node.js', 'TypeScript', 'LangChain', 'OpenAI', 'Qdrant'],
  highlights: {
    pt: [
      'Mantenho a página de origem associada a cada trecho do PDF.',
      'Uso embeddings da OpenAI para representar a pergunta e os trechos como vetores.',
      'Busco os trechos no Qdrant e uso o LangChain para compor o contexto da resposta com as referências.'
    ],
    en: [
      'I keep each PDF passage linked to its original page.',
      'I use OpenAI embeddings to represent the question and passages as vectors.',
      'I retrieve passages from Qdrant and use LangChain to assemble the context with page references.'
    ]
  }
}

export const projects: ProjectItem[] = [
  biProject,
  agentProject,
  ragStudy,
  {
    slug: 'sales',
    title: { pt: 'MForce · Força de vendas', en: 'MForce · Sales platform' },
    subtitle: { pt: 'Evolução de produto e integrações com ERP', en: 'Product evolution and ERP integrations' },
    description: {
      pt: 'Plataforma de apoio à operação comercial, com painel administrativo, relatórios e integração com sistemas de gestão.',
      en: 'Platform supporting sales operations, with an administrative dashboard, reports and integrations with management systems.'
    },
    contribution: { pt: 'Desenvolvi relatórios, APIs REST e integrações com ERPs.', en: 'I built reports, REST APIs and ERP integrations.' },
    stack: ['PHP', 'JavaScript', 'SQL', 'REST API'],
    highlights: {
      pt: ['Desenvolvimento de novas funcionalidades no painel administrativo.', 'Criação de relatórios e endpoints REST.', 'Integração com ERPs.'],
      en: ['Developed new administrative dashboard features.', 'Created reports and REST endpoints.', 'Integrated with ERP systems.']
    }
  },
  {
    slug: 'commerce',
    title: { pt: 'E-commerce', en: 'E-commerce' },
    subtitle: { pt: 'Integração de pagamentos e serviços externos', en: 'Payment and external service integrations' },
    description: {
      pt: 'Plataforma de comércio eletrônico com diferentes meios de pagamento e integrações com serviços de terceiros.',
      en: 'E-commerce platform with different payment methods and third-party service integrations.'
    },
    contribution: { pt: 'Integrei gateways para pagamentos por Pix e boleto.', en: 'I integrated payment gateways for Pix and boleto payments.' },
    stack: ['PHP', 'REST', 'Pix', 'Boleto'],
    highlights: {
      pt: ['Integração com gateways de pagamento.', 'Implementação de fluxos para Pix e boleto.', 'Comunicação com APIs de terceiros.'],
      en: ['Integrated payment gateways.', 'Implemented Pix and bank slip payment flows.', 'Connected to third-party APIs.']
    }
  },
  {
    slug: 'delivery',
    title: { pt: 'Delivery para gastronomia', en: 'Restaurant ordering system' },
    subtitle: { pt: 'Pedidos para restaurantes e lanchonetes', en: 'Ordering system for restaurants and snack bars' },
    description: {
      pt: 'Sistema para pedidos com arquitetura e desenvolvimento usando Node.js, JavaScript e MySQL, com foco na experiência operacional do negócio.',
      en: 'Ordering system designed and developed using Node.js, JavaScript and MySQL, focused on operational business experience.'
    },
    contribution: { pt: 'Projetei e desenvolvi o sistema de pedidos com Node.js e MySQL.', en: 'I designed and built the ordering system with Node.js and MySQL.' },
    stack: ['Node.js', 'JavaScript', 'MySQL'],
    highlights: {
      pt: ['Participação na arquitetura e no desenvolvimento.', 'Implementação do fluxo de pedidos.', 'Uso de Node.js e MySQL.'],
      en: ['Contributed to architecture and development.', 'Implemented the ordering flow.', 'Used Node.js and MySQL.']
    }
  }
]

export const careerStages = [
  {
    number: '01',
    title: { pt: 'Construir e sustentar', en: 'Build and maintain' },
    description: {
      pt: 'Desenvolvimento web com PHP, JavaScript e MySQL, criando funcionalidades e mantendo sistemas em operação.',
      en: 'Web development with PHP, JavaScript and MySQL, delivering features and maintaining production systems.'
    }
  },
  {
    number: '02',
    title: { pt: 'Conectar sistemas', en: 'Connect systems' },
    description: {
      pt: 'Evolução de aplicações com Laravel, APIs REST e integrações com ERPs, gateways de pagamento e serviços externos.',
      en: 'Evolving applications with Laravel, REST APIs and integrations with ERPs, payment gateways and external services.'
    }
  },
  {
    number: '03',
    title: { pt: 'Projetar soluções', en: 'Design solutions' },
    description: {
      pt: 'Ampliação da atuação para arquitetura e desenvolvimento de soluções de BI e pedidos, com Vue.js, TypeScript, Node.js, PostgreSQL e Redis.',
      en: 'Broader involvement in architecture and development of analytics and ordering solutions using Vue.js, TypeScript, Node.js, PostgreSQL and Redis.'
    }
  },
  {
    number: '04',
    title: { pt: 'Integrar IA ao BI', en: 'Bring AI to BI' },
    description: {
      pt: 'Criei o chat com Claude e 18 ferramentas de leitura. O backend valida o acesso por empresa e usuário. Estou desenvolvendo a integração via MCP para outros assistentes.',
      en: 'I built the chat with Claude and 18 read-only tools. The backend checks company and user access. I’m developing the MCP integration for other assistants.'
    }
  },
  {
    number: '05',
    title: { pt: 'Evoluir a engenharia', en: 'Improve engineering practices' },
    description: {
      pt: 'Uso desenvolvimento orientado por especificações (SDD) com Claude Code e OpenAI Codex. No BI, criei 30 cenários de teste com um modelo simulado e acompanho latência p95 e erros por ferramenta.',
      en: 'I use spec-driven development (SDD) with Claude Code and OpenAI Codex. For BI, I wrote 30 test scenarios with a mock model and track p95 latency and errors per tool.'
    }
  }
]

export type LearningItem = {
  kind: 'mentorship' | 'course' | 'community'
  title: { pt: string; en: string }
  issuer?: string
  date?: { pt: string; en: string }
  description: { pt: string; en: string }
}

export const learningItems: LearningItem[] = [
  {
    kind: 'course',
    title: { pt: 'Construindo Aplicações RAG', en: 'Building RAG Applications' },
    issuer: 'Tech Leads Club',
    date: { pt: 'Dezembro de 2026', en: 'December 2026' },
    description: {
      pt: 'Na prática com PDFs, uso LangChain, embeddings da OpenAI e busca vetorial no Qdrant para gerar respostas que citam as páginas de origem.',
      en: 'In my PDF project, I use LangChain, OpenAI embeddings and vector search in Qdrant to generate answers that cite the original pages.'
    }
  },
  {
    kind: 'course',
    title: { pt: 'Fundamentos do Desenvolvimento de Software Enterprise', en: 'Fundamentals of Enterprise Software Development' },
    issuer: 'Tech Leads Club',
    date: { pt: 'Dezembro de 2026', en: 'December 2026' },
    description: {
      pt: 'Construí uma aplicação de streaming com NestJS e TypeORM. Usei DDD e arquitetura hexagonal para delimitar módulos e pratiquei transações e comunicação por filas.',
      en: 'I built a streaming application with NestJS and TypeORM, used DDD and hexagonal architecture to define module boundaries, and practiced transactions and queue-based communication.'
    }
  },
  {
    kind: 'mentorship',
    title: { pt: 'Clean Code e Clean Architecture', en: 'Clean Code and Clean Architecture' },
    issuer: 'branas.io',
    date: { pt: 'Abril de 2025', en: 'April 2025' },
    description: {
      pt: 'Mentoria com foco em arquitetura, padrões de projeto e aplicação desses conceitos em JavaScript e TypeScript.',
      en: 'Mentorship focused on architecture, design patterns and applying these concepts with JavaScript and TypeScript.'
    }
  },
  {
    kind: 'mentorship',
    title: { pt: 'Mentoria Next-Gen PHP', en: 'Next-Gen PHP Mentorship' },
    issuer: 'DifferDev',
    date: { pt: 'Maio de 2025', en: 'May 2025' },
    description: {
      pt: 'Aprofundamento em PHP, Docker, padrões de projeto e Clean Architecture.',
      en: 'Deeper study of PHP, Docker, design patterns and Clean Architecture.'
    }
  },
  {
    kind: 'community',
    title: { pt: 'Tech Leads Club', en: 'Tech Leads Club' },
    description: {
      pt: 'Participação na comunidade como parte do aprendizado e da evolução profissional contínuos.',
      en: 'Community participation as part of ongoing learning and professional growth.'
    }
  }
]
