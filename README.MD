# Tasks Management API

API REST desenvolvida para gerenciamento de usuários, equipes e tarefas.

O projeto permite autenticação utilizando JWT, criação e gerenciamento de equipes, associação de usuários às equipes e controle de tarefas atribuídas aos membros do sistema.

## Objetivo

O objetivo deste projeto é aplicar conceitos de desenvolvimento backend utilizando Node.js, TypeScript, Prisma ORM e PostgreSQL, implementando autenticação, autorização, relacionamentos entre entidades e testes automatizados.

## Tecnologias Utilizadas

- Node.js
- TypeScript
- Express.js
- Prisma ORM
- PostgreSQL
- JWT (JSON Web Token)
- Bcrypt
- Jest
- Supertest
- Zod

## Estrutura do Projeto

src/
├── controllers/
├── middlewares/
├── routes/
├── tests/
├── generated/
└── server.ts

## Funcionalidades

### Usuários

- Criar usuário
- Listar usuários
- Atualizar usuário
- Remover usuário

### Autenticação

- Login utilizando e-mail e senha
- Geração de token JWT
- Proteção de rotas autenticadas

### Equipes

- Criar equipes
- Listar equipes
- Atualizar equipes
- Remover equipes

### Membros das Equipes

- Adicionar usuários às equipes
- Remover usuários das equipes

### Tarefas

- Criar tarefas
- Listar tarefas
- Atualizar tarefas
- Remover tarefas
- Atribuir tarefas aos usuários
- Controle de status das tarefas

### Exemplos de requisição

### Criar Usuário

POST /users

Body:

```json
{
  "name": "John Doe",
  "email": "john@email.com",
  "role": "admin",
  "password": "123456"
}

{
  "name": "Cristina",
  "email": "cristina@email.com",
  "role": "member",
  "password": "654321"
}
```

### Deleta Usuário

DELETE /users

Body:

```json
{
  "user_id": "id do usuário"
}
```

### Cria Session

POST /session

Body:

```json
{
  "email": "cristina@email.com",
  "password": "654321"
}
```

### Cria Tasks

POST /tasks

Body:

```json
{
  "title": "roupa",
  "priority": "low",
  "description":"lavar as roupas"
}

{
  "title": "moto",
  "priority": "medium",
  "description":"lavar a moto"
}

{
  "title": "carro",
  "priority": "high",
  "description":"lavar o carro"
}
```

### Lista Tasks Por Status

GET /tasks/status

Body:

```json
{
  "status": "low",
}

{
  "status": "medium",
}

{
  "status": "high",
}
```

### Lista Tasks Por Prioridade

GET /tasks/priority

Body:

```json
{
  "statuspriority": "low",
}

{
  "statuspriority": "medium",
}

{
  "statuspriority": "high",
}
```

### Atualiza O Status Da Task

PATCH /tasks/:id

Body:

```json
{
    "task_status": "pending"
}
{
    "task_status": "in_progress"
}
{
    "task_status": "completed"
}
```

### Admin Atualiza Valores Da Task

PATCH /tasks/adminEditTask/:id

Body:

```json
{
  "title": "carro",
  "description": "lavar o carro",
  "status": "completed",
  "priority": "high"
}
```

### Atribui Task A Um Usuário

PATCH /tasks

Body:

```json
{
  "task_id": "id da tarefa",
  "member_id": "id do usuario",
  "team_id": "id do time"
}
```

### Lista Histórico Da Tarefa

GET /tasks/taskHistory

Body:

```json
{
  "task_id": "id da tarefa"
}
```

## Criar time

POST /teams

Body:

```json
{
  "name": "nome da tarefa",
  "description": "descrição da tarefa"
}
```

## Editar time

PATCH /teams

Body:

```json
{
  "id": "id do time",
  "team_name": "nome do time",
  "team_description": "descrição do time"
}
```

## Deletar time

DELETE /teams

Body:

```json
{
  "id": "id do time"
}
```

## Cria Team-members

POST /team-members

Body:

```json
{
  "user_id": "id do usuario",
  "team_id": "id do time"
}
```

## Deleta Team-members

DELETE /team-members

Body:

```json
{
  "user_id": "id do usuario",
  "team_id": "id do time"
}
```

## Arquitetura

O projeto segue uma arquitetura baseada em:

- Controllers
- Routes
- Middlewares
- Prisma ORM
- Banco de Dados PostgreSQL

## Instalação

Clone o repositório:

```bash
git clone https://github.com/layonsales/tasks-management-api.git
```

Entre na pasta do projeto:

```bash
cd tasks-management-api
```

Instale as dependências:

```bash
npm install
```

## Configuração das Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
DATABASE_URL="SUA_DATABASE_URL"
JWT_SECRET="SUA_CHAVE_SECRETA"
PORT=3333
```

## Copie o arquivo `.env-example`:

```bash
cp .env.example .env
```

Preencha as variáveis necessárias antes de executar o projeto.

## Banco de Dados

Execute as migrations:

```bash
npx prisma migrate dev
```

Gere o Prisma Client:

```bash
npx prisma generate
```

## Estrutura do Banco de Dados

### User

Representa os usuários do sistema.

Campos principais:

- id
- name
- email
- password
- role (admin ou member)

### Teams

Representa as equipes.

Campos principais:

- id
- name
- description

### TeamMembers

Tabela responsável por relacionar usuários e equipes.

Campos principais:

- user_id
- team_id

### Tasks

Representa as tarefas do sistema.

Campos principais:

- title
- description
- status
- priority
- assigned_to
- team_id

Status disponíveis:

- pending
- in_progress
- completed

Prioridades disponíveis:

- low
- medium
- high

### TasksHistory

Armazena o histórico de mudanças de status das tarefas.

Campos principais:

- task_id
- changed_by
- old_status
- new_status
- changed_at

## Executando o Projeto

Modo desenvolvimento:

```bash
npm run dev
```

Build de produção:

```bash
npm run build
```

Executar versão de produção:

```bash
npm start
```

## Testes

Executar todos os testes:

```bash
npm test
```

Modo watch:

```bash
npm run test:watch
```

Cobertura de testes:

```bash
npm run test:coverage
```

## Endpoints

### Autenticação

POST /session

### Usuários

POST /users
GET /users
DELETE /users

### Equipes

POST /teams
GET /teams
PATCH /teams
DELETE /teams

### Membros das Equipes

POST /team-members
GET /team-members
PATCH /team-members
DELETE /team-members

### Tarefas

POST /tasks
GET /tasks
GET /tasks/status
GET /tasks/priority
GET /tasks/taskHistory
PATCH /tasks/:id
PATCH /tasks/adminEditTask/:id
PATCH /tasks
DELETE /tasks

## Controle de Acesso

A API utiliza autenticação baseada em JWT.

Existem dois níveis de usuário:

### Admin

Pode:

- Criar tarefas
- Atribuir tarefas
- Editar qualquer tarefa
- Criar equipes
- Editar equipes
- Excluir equipes
- Adicionar membros às equipes
- Remover membros das equipes
- Excluir usuários

### Member

Pode:

- Autenticar-se
- Visualizar tarefas
- Atualizar tarefas atribuídas a ele
- Consultar informações disponíveis da API

As permissões são verificadas através de middlewares de autenticação e autorização.

## Diferenciais do Projeto

- Autenticação utilizando JWT
- Controle de permissões por perfil de usuário
- Relacionamento entre usuários, equipes e tarefas
- Histórico de alterações de status das tarefas
- Testes automatizados utilizando Jest e Supertest
- Persistência de dados com PostgreSQL e Prisma ORM

## Desafios Enfrentados

Durante o desenvolvimento foram trabalhados conceitos como:

- Autenticação com JWT
- Controle de permissões baseado em papéis (RBAC)
- Relacionamentos 1:N e N:N utilizando Prisma
- Histórico de alterações das tarefas
- Testes automatizados de endpoints com Jest e Supertest
- Deploy da aplicação em ambiente de produção

## Deploy

Aplicação disponível em:

https://tasks-management-api-ybxa.onrender.com

## Autor

Láyom Salles
