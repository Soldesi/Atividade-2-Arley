# Atividade 2 – Padrão Arquitetural MVC

**Técnicas de Programação II – Prof. Arley**

Refatoração da aplicação base para aplicar o padrão arquitetural **MVC (Model-View-Controller)**.

---

## O que foi feito

A aplicação original já possuía `models`, `controllers` e `routes`, mas os controllers retornavam as respostas HTTP diretamente com `res.json()`. Isso misturava a responsabilidade de **coordenar a lógica** com a de **formatar a resposta**.

A refatoração criou a camada `views`, que passou a ser a única responsável por montar e enviar as respostas JSON. Os controllers foram atualizados para chamar a view correspondente em vez de chamar `res.json()` diretamente.

---

## Estrutura do Projeto

```
src/
├── models/
│   ├── interfaces/
│   │   └── ILinearStructure.ts   # Contrato das estruturas
│   ├── LinearStructure.ts        # Classe abstrata base
│   ├── Stack.ts                  # Pilha (LIFO)
│   ├── Queue.ts                  # Fila (FIFO)
│   ├── ListStructure.ts          # Lista com acesso por índice
│   └── instances.ts              # Instâncias compartilhadas em memória
│
├── controllers/
│   ├── StackController.ts        # Coordena requisições da pilha
│   ├── QueueController.ts        # Coordena requisições da fila
│   ├── ListController.ts         # Coordena requisições da lista
│   └── StructureStatsController.ts
│
├── views/                        # ← camada criada na refatoração
│   ├── StackView.ts              # Formata respostas da pilha
│   ├── QueueView.ts              # Formata respostas da fila
│   ├── ListView.ts               # Formata respostas da lista
│   └── StatsView.ts              # Formata resposta de estatísticas
│
├── routes/
│   ├── index.ts
│   ├── stackRoutes.ts
│   ├── queueRoutes.ts
│   ├── listRoutes.ts
│   └── statsRoutes.ts
│
└── server.ts
```

---

## Como o MVC está aplicado

| Camada | Responsabilidade |
|---|---|
| **Model** | Armazena os dados em memória e executa as regras de negócio (push, pop, shift, splice…) |
| **Controller** | Recebe a requisição HTTP, valida os parâmetros, aciona o model e chama a view |
| **View** | Formata e envia a resposta JSON com o status HTTP correto |

### Exemplo de fluxo — `POST /stack`

```
Cliente HTTP
    │
    ▼
stackRoutes.ts        → define POST /stack → StackController.add
    │
    ▼
StackController.add   → valida body, chama stack.add(item)
    │
    ▼
Stack (model)         → executa items.push(item)
    │
    ▼
StackView.added       → res.status(201).json({ mensagem: "Item adicionado na pilha." })
    │
    ▼
Cliente HTTP
```

---

## Endpoints disponíveis

### Pilha — `/stack`

| Método | Rota | Descrição |
|---|---|---|
| POST | `/stack` | Adiciona item no topo |
| DELETE | `/stack` | Remove item do topo |
| GET | `/stack/peek` | Consulta o topo sem remover |
| GET | `/stack` | Lista todos os itens |
| DELETE | `/stack/clear` | Limpa a pilha |

### Fila — `/queue`

| Método | Rota | Descrição |
|---|---|---|
| POST | `/queue` | Adiciona item no final |
| DELETE | `/queue` | Remove item da frente |
| GET | `/queue/peek` | Consulta a frente sem remover |
| GET | `/queue` | Lista todos os itens |
| DELETE | `/queue/clear` | Limpa a fila |

### Lista — `/list`

| Método | Rota | Descrição |
|---|---|---|
| POST | `/list` | Adiciona item no final |
| DELETE | `/list` | Remove o último item |
| DELETE | `/list/:index` | Remove item por índice |
| GET | `/list/:index` | Consulta item por índice |
| GET | `/list/peek` | Consulta o último sem remover |
| GET | `/list` | Lista todos os itens |
| DELETE | `/list/clear` | Limpa a lista |

### Estatísticas — `/stats`

| Método | Rota | Descrição |
|---|---|---|
| GET | `/stats` | Retorna total de estruturas criadas e o estado atual de cada uma |

---

## Como executar

```bash
npm install
npm run dev
```

O servidor inicia em `http://localhost:3000`.

---

## Observações

- Os dados são mantidos **em memória** — reiniciar o servidor limpa tudo.
- Nenhuma funcionalidade nova foi adicionada; o foco foi exclusivamente a **organização arquitetural**.
