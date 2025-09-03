# Microsserviço de Atendimento ao Cliente

Projeto desenvolvido para a disciplina de [Nome da Disciplina], com o objetivo de criar uma API REST para um sistema de atendimento ao cliente, utilizando uma arquitetura de microsserviços e banco de dados NoSQL.

## Tecnologias Utilizadas

- Node.js
- Express.js
- MongoDB
- Docker & Docker Compose
- Jest & Supertest (para testes)

## Pré-requisitos

Para executar este projeto, é necessário ter o **Docker** e o **Docker Compose** instalados.
- [Link para instalar o Docker](https://www.docker.com/products/docker-desktop/)

## Como Executar o Projeto

1.  **Clone o repositório:**
    ```bash
    git clone [https://github.com/seu-usuario/seu-repositorio.git](https://github.com/seu-usuario/seu-repositorio.git)
    cd seu-repositorio
    ```

2.  **Crie o arquivo de variáveis de ambiente:**
    Renomeie o arquivo `.env.example` para `.env`. Para este projeto, o conteúdo padrão já é suficiente para rodar com Docker.
    ```bash
    # MONGO_URI para o ambiente Docker
    MONGO_URI=mongodb://mongo:27017/atendimento-db
    ```
    *(**Obs:** Para isso funcionar, crie um arquivo chamado `.env.example` no seu projeto com o conteúdo acima para que o professor saiba qual variável é necessária).*

3.  **Suba os containers com Docker Compose:**
    Este comando irá construir a imagem da API, baixar a imagem do MongoDB e iniciar os serviços.
    ```bash
    docker-compose up --build
    ```

A API estará disponível em `http://localhost:3000`.

## Como Executar os Testes

Com os containers rodando, abra um **novo terminal** e execute o seguinte comando para rodar os testes de integração:

```bash
docker-compose exec api npm test
```

## Endpoints da API

A seguir estão os endpoints disponíveis para teste (utilize o Postman ou similar).

### Tickets
| Verbo  | Rota                  | Descrição                           |
|--------|-----------------------|---------------------------------------|
| `POST` | `/api/tickets`        | Cria um novo ticket de atendimento.   |
| `GET`  | `/api/tickets`        | Lista todos os tickets.               |
| `GET`  | `/api/tickets/:id`    | Busca um ticket específico por ID.    |
| `PUT`  | `/api/tickets/:id`    | Atualiza um ticket por ID.            |
| `DELETE`| `/api/tickets/:id`    | Deleta um ticket por ID.              |

### Atendentes
| Verbo  | Rota                  | Descrição                           |
|--------|-----------------------|---------------------------------------|
| `POST` | `/api/atendentes`     | Cadastra um novo atendente.           |
| `GET`  | `/api/atendentes`     | Lista todos os atendentes.            |
| `GET`  | `/api/atendentes/:id` | Busca um atendente por ID.            |
| `PUT`  | `/api/atendentes/:id` | Atualiza um atendente por ID.         |
| `DELETE`| `/api/atendentes/:id` | Deleta um atendente por ID.           |

### Registros de Atendimento
| Verbo  | Rota                                | Descrição                                     |
|--------|-------------------------------------|-----------------------------------------------|
| `POST` | `/api/registros`                    | Adiciona um novo registro a um ticket.        |
| `GET`  | `/api/registros`                    | Lista todos os registros.                     |
| `GET`  | `/api/tickets/:ticketId/registros`  | Lista todos os registros de um ticket.        |
