# Marcio Satin — AI Engineer · Software Engineer

[Acessar o portfólio](https://marciosatin.github.io/portifolio/)

Portfólio em português e inglês sobre engenharia de IA, desenvolvimento full stack e arquitetura de sistemas. A interface usa Vue 3, TypeScript, Vite e Tailwind CSS.

## IA na prática

A seção apresenta quatro conversas ilustrativas com dados fictícios. Em cada uma, é possível acompanhar como o sistema chegaria à resposta e abrir os detalhes técnicos do projeto.

- **BI com Claude** — consultas de vendas com 18 ferramentas de leitura e validação de permissões no backend. A integração via MCP para outros assistentes está em desenvolvimento.
- **Agentes com RAG** — busca nos documentos de cada agente de WhatsApp com embeddings da OpenAI, PostgreSQL e pgvector.
- **Agentes com MCP** — exemplo de consulta de estoque por uma ferramenta externa habilitada para o agente.
- **RAG em PDFs** — estudo com LangChain e Qdrant para gerar respostas com referências às páginas de origem.

Os exemplos rodam no navegador com conteúdo local. Nenhuma chave de API ou conexão com os sistemas apresentados é necessária.

## Execução local

Use Node.js 20.19+ ou 22.12+ e npm 10+.

```bash
npm ci
npm run dev
```

Abra o endereço exibido pelo Vite, normalmente [localhost:5173](http://localhost:5173/). Use **PT** ou **EN** para mudar o idioma. Para explorar o terminal, pressione **Ctrl+K** ou **⌘K** e digite `help`.

## Verificação e build

```bash
npm run typecheck
npm run build
npm run preview
```

O Vite gera os arquivos estáticos em `dist/`.

## Publicação

A cada push na `main`, o [GitHub Actions](https://github.com/marciosatin/portifolio/actions/workflows/pages.yml) instala as dependências, verifica os tipos e gera o site. Se o build passar, o GitHub Pages publica o conteúdo de `dist/`. Também é possível executar o fluxo manualmente na `main`.

## Conteúdo

- [Textos em português e inglês](src/composables/useLocale.ts)
- [Exemplos de IA](src/data/aiExamples.ts)
- [Projetos, experiência e cursos](src/data/content.ts)
- [Componentes da interface](src/components/)
