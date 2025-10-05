# Ingressos API

Projeto NestJS configurado com TypeORM, PostgreSQL, Swagger e validacao de ambiente para servir como boilerplate de novos servicos.

## Visao geral

- Arquitetura baseada em modules NestJS.
- Configuracao centralizada via `@nestjs/config` com validacao usando `class-validator`.
- Integracao com PostgreSQL utilizando TypeORM e carregamento automatico de entidades.
- Documentacao interativa com Swagger.
- Ambiente pronto para Docker (API + banco) e scripts de migracao.

## Requisitos

- Node.js 20+
- npm 10+
- Docker e Docker Compose (opcional, para executar containers)

## Configuracao inicial

1. Copie o arquivo de exemplo de variaveis de ambiente:
   ```bash
   cp .env.example .env
   ```
2. Ajuste as variaveis conforme necessario (`APP_PORT`, credenciais do banco etc.).
3. Instale as dependencias:
   ```bash
   npm install
   ```

## Scripts principais

- `npm run start` - executa em modo padrao.
- `npm run start:dev` - modo desenvolvimento com live reload.
- `npm run build` - gera artefatos compilados em `dist`.
- `npm test` / `npm run test:e2e` - suites de testes unitarios e e2e.
- `npm run docker:up` - sobe os containers definidos em `docker-compose.yml`.
- `npm run migration:generate -- src/database/migrations/NomeDaMigration` - cria nova migration.
- `npm run migration:run` - aplica migrations pendentes.

## Executar com Docker

```bash
npm run docker:up
```

O comando construi o container da API (modo desenvolvimento) e inicializa um PostgreSQL em `localhost:${DB_PORT:-5432}`. Os arquivos do projeto sao montados via volume para suportar hot reload.

## Swagger

Depois de iniciar a aplicacao (localmente ou via Docker), a documentacao esta disponivel em:

```
http://localhost:3000/api/docs
```

Se voce alterar `APP_PORT` ou `APP_GLOBAL_PREFIX` no `.env`, ajuste a URL de acordo.

## Tests

- `npm test` roda os testes unitarios (Jest).
- `npm run test:e2e` executa os testes end-to-end.
- `npm run test:cov` gera relatorio de cobertura.

## Estrutura do projeto

- `src/config` - configuracoes, tipagens e validacao do ambiente.
- `src/app` - modulo principal com controller de health-check e DTOs.
- `src/database/migrations` - pasta para migrations compiladas.
- `typeorm.config.ts` - configuracao reutilizavel do TypeORM CLI.
- `docker-compose.yml` e `Dockerfile` - setup de containers para desenvolvimento e producao.

## Licenca

Projeto baseado no NestJS (MIT). Ajuste conforme as necessidades do seu produto.
