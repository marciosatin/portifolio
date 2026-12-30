import { agentProject, biProject, ragStudy } from './content'

export const aiExamples = [
  {
    id: 'bi',
    project: biProject,
    pt: {
      label: 'BI com Claude',
      question: 'Como ficaram as vendas de maio em relação a abril?',
      answer: 'As vendas passaram de R$ 80 mil em abril para R$ 92 mil em maio. O aumento foi de R$ 12 mil, ou 15%.',
      steps: [
        'O Claude identifica os períodos e escolhe uma das 18 ferramentas de leitura do BI.',
        'O backend confere os parâmetros e as permissões do usuário e da empresa. O mesmo serviço dos relatórios consulta as vendas.',
        'O Claude recebe os totais autorizados e explica a variação. O backend registra a chamada para auditoria.'
      ]
    },
    en: {
      label: 'BI with Claude',
      question: 'How did May sales compare with April?',
      answer: 'Sales rose from R$80,000 in April to R$92,000 in May. That’s an increase of R$12,000, or 15%.',
      steps: [
        'Claude identifies the two periods and selects one of the 18 read-only BI tools.',
        'The backend checks the parameters and user and company permissions. The same service that powers the reports retrieves the sales data.',
        'Claude receives the authorized totals and explains the change. The backend logs the call for auditing.'
      ]
    }
  },
  {
    id: 'agents-rag',
    project: agentProject,
    pt: {
      label: 'Agentes com RAG',
      question: 'Recebi meu pedido há três dias. Ainda posso devolver?',
      answer: 'Sim. A loja aceita devoluções em até sete dias após a entrega. Em “Meus pedidos”, escolha o pedido e toque em “Solicitar devolução”.',
      steps: [
        'A equipe cadastra a política da loja no painel. O backend divide o texto em trechos e gera embeddings com a OpenAI.',
        'Quando a pergunta chega pelo WhatsApp, o pgvector busca até cinco trechos semelhantes na base daquele agente.',
        'O agente combina os trechos com o histórico da conversa para responder. Esse processo é a geração aumentada por recuperação (RAG).'
      ]
    },
    en: {
      label: 'Agents with RAG',
      question: 'My order arrived three days ago. Can I still return it?',
      answer: 'Yes. This store accepts returns within seven days of delivery. Go to “My orders”, select your order and tap “Request a return”.',
      steps: [
        'The team adds the store policy to the dashboard. The backend splits it into passages and generates embeddings with OpenAI.',
        'When the WhatsApp question arrives, pgvector finds up to five similar passages in that agent’s knowledge base.',
        'The agent combines the passages with conversation history to answer. This is retrieval-augmented generation (RAG).'
      ]
    }
  },
  {
    id: 'agents-mcp',
    project: agentProject,
    pt: {
      label: 'Agentes com MCP',
      question: 'Vocês ainda têm a camiseta azul no tamanho M?',
      answer: 'A loja tem três camisetas azuis no tamanho M em estoque.',
      steps: [
        'Neste exemplo, a equipe conecta um servidor pelo Model Context Protocol (MCP) e habilita a consulta de estoque para o agente.',
        'O modelo solicita a consulta com produto, cor e tamanho. O backend verifica se a ferramenta continua aprovada antes de chamá-la.',
        'O agente responde com o saldo que a ferramenta retornou. O histórico registra status e duração, sem guardar o conteúdo da consulta.'
      ]
    },
    en: {
      label: 'Agents with MCP',
      question: 'Do you still have the blue T-shirt in medium?',
      answer: 'The store has three blue T-shirts in size M in stock.',
      steps: [
        'In this example, the team connects a server using the Model Context Protocol (MCP) and enables inventory lookup for the agent.',
        'The model requests a lookup by product, color and size. The backend checks the tool is still approved before calling it.',
        'The agent replies with the stock level returned by the tool. The call log records status and duration without storing the query content.'
      ]
    }
  },
  {
    id: 'pdf',
    project: ragStudy,
    pt: {
      label: 'RAG em PDFs',
      question: 'Onde o manual explica como recalibrar o sensor?',
      answer: 'Na página 12, em “Calibração”. O manual orienta a posicionar o sensor em uma superfície plana e pressionar o botão de ajuste por três segundos.',
      steps: [
        'Na API de estudo em Node.js e TypeScript, cada trecho do PDF mantém a referência à página original.',
        'A busca vetorial no Qdrant compara os embeddings da pergunta e dos trechos, gerados pela OpenAI.',
        'Com o LangChain, reúno os trechos recuperados e as referências para que o leitor possa conferir a resposta no PDF.'
      ]
    },
    en: {
      label: 'RAG for PDFs',
      question: 'Where does the manual explain how to recalibrate the sensor?',
      answer: 'See “Calibration” on page 12. The manual says to place the sensor on a flat surface and hold the adjustment button for three seconds.',
      steps: [
        'In my Node.js and TypeScript study project, each PDF passage retains its original page reference.',
        'Vector search in Qdrant compares the OpenAI embeddings of the question and the passages.',
        'I use LangChain to assemble the retrieved passages and references so readers can check the answer against the PDF.'
      ]
    }
  }
]
