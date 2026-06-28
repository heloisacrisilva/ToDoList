
# **To-Do List**

Uma aplicação web para gerenciar suas tarefas, com a funcionalidade de criar, visualizar, editar, concluir e deletar tarefas. Além disso, é possível atribuir a elas categorias e níveis de prioridade!

## **Índice**
1. [Sobre o Projeto](#sobre-o-projeto)
2. [Tecnologias Utilizadas](#tecnologias-utilizadas)
3. [Outras Ferramentas](#outras-ferramentas)
4. [Funcionalidades](#funcionalidade)
5. [Instalação](#instalação)
6. [Como Usar](#como-usar)
7. [Estrutura de Diretórios](#estrutura-de-diretórios)
8. [API Endpoints](#api-endpoints)

---

## **Sobre o Projeto**
Este é um projeto simples de To-Do List desenvolvido para fins de aprendizado e prática com tecnologias web. Ele inclui:
- Interface responsiva para desktop e dispositivos móveis.
- Criação, edição e exclusão de tarefas.
- Integração com uma API para gerenciamento de dados.
- Organização de tarefas por prioridade, status e categorias.

---

## **Tecnologias Utilizadas**
### **Frontend**
- **Framework:** [Next.js](https://nextjs.org/docs)
- **Linguagem:** [TypeScript](https://www.typescriptlang.org/docs/)
- **Estilização:** [StyledComponents](https://styled-components.com/docs)

### **Backend**
- **Linguagem:** [Go](https://go.dev/learn/)
- **Framework Web:** [Gin](https://github.com/gin-gonic/gin)
- **Banco de Dados:** [SQLite](https://www.sqlite.org/docs.html)
- **ORM:** [Gorm](https://gorm.io/docs/)

### **Outras Ferramentas**
- **Gerenciamento de Estado:** React Context API.
- **Documentação da API:** Swagger.
- **Containerização:** Docker.

---

## **Funcionalidades**
- **Tarefas:**
  - Criar, visualizar, editar, concluir e excluir.
  - Associação com categorias.
  - Busca de tarefas por título.
  - Filtragem por:
    - **Categoria**
    - **Prioridade**
    - **Status**

- **Feedbacks Visuais:**
  - Notificações e alertas utilizando toasts.

- **Interface Responsiva:**
  - Adaptada para dispositivos móveis e desktops.

- **Documentação da API:**
  - Swagger disponível em `http://localhost:3001/swagger/index.html`.

---

## **Instalação**
### Pré-requisitos
- **Node.js** (versão mínima: `16.x`): [Download Node.js](https://nodejs.org/)
- **Go** (versão mínima: `1.20`): [Download Go](https://go.dev/)
- **Git** (opcional, mas recomendado): [Download Git](https://git-scm.com/)

### Passos para rodar o projeto:

1. Clone este repositório:
   ```bash
   git clone https://github.com/Raccoon-Monks/onboarding_Heloisa
   cd onboarding_Heloisa

2. Iniciar o Backend:
 - **Navegue para /Backend/api**
 - **Instale as dependências:** go mod tidy
 - **Inicie o servidor:** go run main.go
 - **O backend estará disponível em http://localhost:3001**

 3. Iniciar o Frontend:
 - **Navegue para /Frontend**
 - **Instale as dependências:** yarn add
 - **Inicie o servidor:** yarn dev
 - **O frontend estará disponível em http://localhost:3000**

### Como usar:

1. **Abra o navegador e acesse:** http://localhost:3000
2. **Gerenciar Tarefas:**
    - Clique em "Criar Tarefa" para criar uma nova.
    - Conclua ou marque como pendente uma tarefa existente pelo checkbox.
    - Visualize, edite ou exclua uma tarefa existente pelo menu select (três pontinhos no canto direito da tarefa).
    - Navegue entre as categorias, níveis de prioridade e status dentro do menu para visualizar tarefas relacionadas.

### Estrututa de Diretórios:

```bash 
todo-list/
├── ONBOARDING_HELOISA/
│   ├── Backend/                      # Backend da aplicação (API em Go)
│   │   ├── api/                      # Diretório principal da API
│   │   │   ├── controllers/          # Controladores da aplicação 
│   │   │   ├── entities/             # Modelos de dados da aplicação
│   │   │   ├── routes/               # Definição das rotas da API
│   │   │   ├── swagger.json          # Documentação da API em formato Swagger
│   │   ├── Dockerfile                # Configuração do Docker para o backend
│   │   ├── go.mod                    # Dependências do Go
│   │   ├── go.sum                    # Checksum das dependências
│   │   ├── main.go                   # Arquivo principal para execução da API
│   │   ├── todo.db                   # Banco de dados SQLite 
│   └── Frontend/                     # Frontend da aplicação (Next.js)
│   │   ├── .next/                    # Arquivos gerados pelo Next.js (build)
│   │   ├── node_modules/             # Dependências do projeto (yarn)
│   │   ├── public/                   # Imagens
│   │   ├── src/                      # Código-fonte da aplicação
│   │   │   ├── actions/              # Ações para manipulação de estados e dados da API
│   │   │   ├── app/                  # Configurações iniciais do Next.js
│   │   │   ├── components/           # Componentes reutilizáveis como botões, listas e formulários
│   │   │   ├── hooks/                # Hooks personalizados
│   │   │   ├── lib/                  # Biblioteca para Styled Components
│   │   │   ├── providers/            # Contextos e provedores globais
│   │   │   ├── theme/                # Definições de temas e estilos globais
│   │   │   ├── types/                # Tipagens 
│   │   │   │   └── styled.d.ts       # Tipagem para Styled Components
│   │   ├── .eslintrc.json            # Configuração do ESLint
│   │   ├── .gitignore                # Arquivos e pastas ignorados pelo Git
│   │   ├── Dockerfile                # Configuração do Docker para o frontend
│   │   ├── next-env.d.ts             # Tipagens padrão do Next.js
│   │   ├── next.config.ts            # Configurações do Next.js
│   │   ├── package-lock.json         # Lockfile para dependências (yarn)
│   │   ├── package.json              # Lista de dependências e scripts do projeto
│   │   ├── registry.tsx              # Registro de componentes ou rotas
│   │   ├── tsconfig.json             # Configuração do TypeScript
│   │   └── yarn.lock                 # Lockfile para dependências do Yarn
├── docker-compose.yml                # Arquivo para orquestração de contêineres Docker
└──  README.MD                        # README da aplicação

```

## API Endpoints:

**Tarefas**
- GET /tasks: Obter todas as tarefas.
- GET /tasks/{id}: Obter tarefa específica pelo ID.
- POST /tasks: Criar uma nova tarefa.
- PATCH /tasks/{id}: Atualizar tarefa por ID.
- DELETE /tasks/{id}: Excluir tarefa por ID.

**Categorias**
- GET /categories: Obter todas as categorias.
- POST /categories: Criar uma nova categoria.
- DELETE /categories/{id}: Excluir categoria por ID.