# Golden Raspberry Awards API

API RESTful consulta de indicados e vencedores da categoria **Pior Filme** do **Golden Raspberry Awards**.

## Tecnologias
- **Node.js**
- **TypeScript**
- **Node.js Test Runner** *node --test & --experimental-test-coverage*
- **Banco de dados SQLite (em memória)** *node --experimental-sqlite*

## Estrutura do projeto

```
golden-raspberry-awards/
├── data/
│   └── movielist.csv                  
├── dist/                              
├── src/                               
│   ├── app.ts                         
│   ├── middleware.ts
│   ├── routes.ts
│   ├── utils/
│   │   ├── producers.split.ts
│   │   └── format.result.ts
│   ├── db/
│   │   ├── database.ts
│   │   ├── seeds.ts
│   │   └── query.ts
│   ├── awards/
│   │   ├── controller.ts
│   │   ├── services.ts
│   │   └── types.ts
│   └── movies/
│       ├── controller.ts
│       ├── repository.ts
│       ├── services.ts
│       └── types.ts
├── tests/
│   ├── movies.test.ts
│   ├── middleware.test.ts
│   └── awards.test.ts
├── .git/
├── .gitignore
├── .nvmrc
├── node_modules/
├── package.json
├── package-lock.json
├── README.md
├── server.ts
└── tsconfig.json
```

## Exemplo de requisições

### Consulta lista de filmes indicados

```
curl -s http://localhost:3000/api/movies
HTTP/1.1 200 OK

[
  {
    "id": 1,
    "year": 1980,
    "title": "Can't Stop the Music",
    "studios": "Associated Film Distribution",
    "producers": "Allan Carr",
    "winner": "true"
  },
  {
    "id": 2,
    "year": 1980,
    "title": "Cruising",
    "studios": "Lorimar Productions, United Artists",
    "producers": "Jerry Weintraub",
    "winner": "false"
  },
  ...
]
```

### Consulta lista de filmes vencedores

```
curl -s http://localhost:3000/api/movies/winners 
HTTP/1.1 200 OK

[
  {
    "id": 1,
    "year": 1980,
    "title": "Can't Stop the Music",
    "studios": "Associated Film Distribution",
    "producers": "Allan Carr"
  },
  {
    "id": 11,
    "year": 1981,
    "title": "Mommie Dearest",
    "studios": "Paramount Pictures",
    "producers": "Frank Yablans"
  },
  ...
]
```

### Consulta produtor com maior intervalo entre dois prêmios consecutivos, e o que obteve dois prêmios mais rápido 

```
curl -s http://localhost:3000/api/awards/intervals
HTTP/1.1 200 OK

{
  "min": [
    {
      "producer": "Joel Silver",
      "interval": 1,
      "previousWin": 1990,
      "followingWin": 1991
    }
  ],
  "max": [
    {
      "producer": "Matthew Vaughn",
      "interval": 13,
      "previousWin": 2002,
      "followingWin": 2015
    }
  ]
}
```

## Pré-requisitos
- [Node.js >= 22.x](https://nodejs.org)
- [npm](https://www.npmjs.com/) |  [yarn](https://yarnpkg.com/) | [pnpm](https://pnpm.io/)


### Clonar o repositório

```bash
git clone https://github.com/adoniasvitorio/golden-raspberry-awards.git
cd golden-raspberry-awards
```

# Instalar dependências

```
npm:
> npm install

yarn:
> yarn install

pnpm:
> pnpm install
```

## Adicione arquivo .csv

```
mv movielist.csv ./golden-raspberry-awards/data/
```

## Executar a aplicação

```
npm run build && npm start
```

A aplicação será iniciada e deve exibir a seguinte mensagem:

```
Server listening at http://localhost:3000/api
Database initialized.
Database seeded successfully.
```

## Testes de integração

```
npm run test
```

## Testes com coverage

```
npm run test:coverage
```