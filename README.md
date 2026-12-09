# CII — Central de Inteligência Imobiliária

**Documento de apresentação e planejamento do projeto**

## 1. Sobre o projeto

O CII (Central de Inteligência Imobiliária) é uma plataforma SaaS voltada à análise do mercado imobiliário.

O objetivo é reunir informações sobre imóveis, bairros e cidades em um único ambiente, permitindo que usuários acompanhem preços, comparem oportunidades e tomem decisões mais fundamentadas.

O projeto começará com foco em Santa Catarina, priorizando inicialmente as cidades do litoral.

## 2. Objetivo dos primeiros 2 meses

Desenvolver e publicar um MVP (Produto Mínimo Viável), com funcionalidades essenciais para que a plataforma já possa ser utilizada e testada por usuários reais.

### Funcionalidades do MVP

- Cadastro e login de usuários.
- Dashboard com indicadores imobiliários.
- Consulta de imóveis por cidade e bairro.
- Filtros por preço, metragem e tipo de imóvel.
- Cálculo do preço anunciado por metro quadrado.
- Gráficos de indicadores e histórico de preços disponíveis.
- Página individual de cada imóvel.
- Link para acessar o anúncio original.
- Interface responsiva para computador e celular.

**Funcionalidades futuras:** agente de IA, monitoramento automático de anúncios, previsão de tendências, análise de investimentos, carteira imobiliária e planos de assinatura.

## 3. Tecnologias escolhidas

| Área | Tecnologia |
|---|---|
| Frontend | JavaScript + TypeScript |
| Framework frontend | Next.js |
| Estilização | Tailwind CSS |
| Componentes | shadcn/ui |
| Backend | Python |
| Framework backend | FastAPI |
| Banco de dados | PostgreSQL + PostGIS |
| ORM | SQLAlchemy |
| Migrações | Alembic |
| Gráficos | Apache ECharts |
| Mapas | MapLibre |
| Versionamento | Git + GitHub |
| Testes | Pytest + Playwright |
| Ambiente | Docker |

## 4. Divisão de responsabilidades

**Programador 1 — Backend (Python)**
- Estrutura da API com FastAPI.
- Banco de dados e autenticação.
- Regras de negócio.
- APIs de usuários, imóveis e indicadores.
- Documentação das rotas.

**Programador 2 — Frontend (JavaScript/TypeScript)**
- Estrutura da aplicação com Next.js.
- Identidade visual e componentes.
- Login e cadastro.
- Dashboard, gráficos e filtros.
- Páginas de pesquisa e detalhes dos imóveis.
- Responsividade.

**Programador 3 — Dados e integração (Python/SQL)**
- Pesquisa de fontes de dados autorizadas.
- Importação de imóveis.
- Normalização e organização dos dados.
- Identificação de imóveis duplicados.
- Cálculo de indicadores imobiliários.
- Integração e testes dos dados.

Todos devem participar das revisões de código, testes e decisões técnicas.

## 5. Cronograma de desenvolvimento

| Semana | Objetivo |
|---|---|
| 1 | Fundação, GitHub, ambientes e primeiro deploy |
| 2 | Banco de dados e autenticação |
| 3 | APIs e importação de imóveis |
| 4 | Dashboard e indicadores iniciais |
| 5 | Inteligência de mercado e histórico |
| 6 | Pesquisa, filtros e detalhes dos imóveis |
| 7 | Integração, testes e correções |
| 8 | Deploy oficial e documentação |

O cronograma considera desenvolvimento nos finais de semana e poderá ser ajustado conforme a disponibilidade da equipe.

## 6. Estrutura do projeto

```text
cii-platform/
│
├── frontend/
│   ├── app/
│   ├── components/
│   ├── services/
│   ├── hooks/
│   └── types/
│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── services/
│   │   ├── repositories/
│   │   ├── core/
│   │   └── jobs/
│   ├── alembic/
│   └── tests/
│
├── database/
│   ├── seeds/
│   └── imports/
│
├── docker-compose.yml
├── .env.example
└── README.md
```

## 7. Hospedagem e deploy

Proposta inicial:

- **Frontend:** Vercel.
- **Backend:** Render.
- **Banco de dados:** Supabase PostgreSQL.

O deploy será conectado ao GitHub, facilitando atualizações e publicação de novas versões.

Os planos e limites dos serviços serão avaliados antes da publicação definitiva.

### Executar a estrutura inicial localmente

1. Copie o arquivo de ambiente:
   ```text
   cp .env.example .env
   ```
2. Inicie os serviços:
   ```text
   docker compose up --build
   ```
3. Acesse:
   - Frontend: `http://localhost:3000`
   - API: `http://localhost:8000`
   - Documentação da API: `http://localhost:8000/docs`
   - Health check: `http://localhost:8000/health`

## 8. Organização da equipe

Para manter o projeto organizado:

- Utilizar GitHub para versionamento e gerenciamento de tarefas.
- Criar uma branch para cada funcionalidade.
- Não enviar alterações diretamente para a branch `main`.
- Utilizar Pull Requests para revisão.
- Manter documentação das funcionalidades.
- Fazer reuniões curtas de alinhamento a cada final de semana.
- Testar as funcionalidades antes de integrá-las.

## 9. Estratégia de dados

A qualidade dos dados será um dos principais diferenciais do CII.

Inicialmente, serão utilizadas fontes de dados abertas ou integrações autorizadas, com importação e organização das informações.

É importante diferenciar:
- Preços anunciados.
- Valores estimados.
- Preços efetivos de transações imobiliárias.

Não devemos apresentar uma estimativa como se fosse um preço real de venda. Também será necessário verificar as permissões de uso comercial das fontes utilizadas.

## 10. Meta final

Ao final dos dois meses, esperamos ter:

- Plataforma publicada na internet.
- Cadastro e autenticação funcionando.
- Dashboard imobiliário.
- Base de imóveis consultável.
- Filtros de pesquisa.
- Indicadores de preço por metro quadrado.
- Gráficos com histórico disponível.
- Página de detalhes dos imóveis.

**Visão do projeto:** construir uma plataforma de inteligência imobiliária que transforme dados do mercado em informações úteis para compradores, investidores, corretores e profissionais do setor.

---

**CII — Central de Inteligência Imobiliária**

*Transformando dados imobiliários em inteligência para decisões melhores.*
