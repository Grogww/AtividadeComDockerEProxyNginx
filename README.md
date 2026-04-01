# Atividade Prática com Docker

**Aluno:** Eduardo Fritsch Silva

## Objetivo

Praticar a containerização de aplicações e configuração de Nginx como reverse proxy usando Docker e Docker Compose.

## Cenários Escolhidos

### Cenário 1: FastBite — Reverse Proxy com Node.js

A FastBite é uma startup de delivery de comida saudável. A aplicação Node.js/Express rodava exposta diretamente na porta 3000. A solução implementada coloca o Nginx como reverse proxy na frente, respondendo na porta 80 sem expor o Node.js ao host.

**Como executar:**

```bash
cd 1_FastBite
docker compose up --build
```

Acesse `http://localhost` para testar. Rotas disponíveis: `/`, `/cardapio`, `/pedido/:id`.

**Arquivos de configuração DevOps:**

- **`Dockerfile`** — Imagem baseada em `node:20-alpine`. Copia o `package.json`, instala as dependências com `npm install` e inicia a aplicação na porta 3000.

- **`docker-compose.yml`** — Define dois serviços:
  - `app`: builda o Dockerfile da aplicação Node.js. Não expõe portas ao host (acessível apenas internamente pela rede do Docker).
  - `nginx`: usa a imagem `nginx:alpine`, mapeia a porta `80:80` do host e monta o `nginx.conf` como volume. Depende do serviço `app`.

- **`nginx.conf`** — Configura um bloco `upstream` apontando para `app:3000` (nome do serviço no Compose) e um `server` na porta 80 que faz `proxy_pass` para esse upstream. Repassa os headers originais do cliente (`Host`, `X-Real-IP`, `X-Forwarded-For`, `X-Forwarded-Proto`).

---

### Cenário 3: DataFlow — Load Balancing com Flask

A DataFlow é uma fintech que precisa de alta disponibilidade para sua API de pagamentos. A solução sobe 3 instâncias de uma API Flask e configura o Nginx para distribuir as requisições entre elas via round-robin. Cada instância retorna seu próprio hostname na resposta para comprovar o balanceamento.

**Como executar:**

```bash
cd 3_DataFlow
docker compose up --build
```

Para comprovar o balanceamento, execute `curl http://localhost` múltiplas vezes e observe o campo `host` alternando entre os containers.

**Arquivos de configuração DevOps:**

- **`Dockerfile`** — Imagem baseada em `python:3.11-alpine`. Instala as dependências do `requirements.txt` (Flask) e executa `app.py` na porta 5000.

- **`docker-compose.yml`** — Define quatro serviços:
  - `api1`, `api2`, `api3`: três instâncias idênticas da API Flask, nomeadas manualmente. Nenhuma expõe porta ao host.
  - `nginx`: imagem `nginx:alpine`, porta `80:80`, monta o `nginx.conf` como volume. Depende das três instâncias da API.

- **`nginx.conf`** — Configura um bloco `upstream` com os três serviços (`api1:5000`, `api2:5000`, `api3:5000`). O Nginx distribui as requisições entre eles automaticamente via round-robin (comportamento padrão do `upstream`). O bloco `server` na porta 80 faz `proxy_pass` para esse upstream.

## Estrutura do Projeto

```
AtividadeDockerNginx/
├── 1_FastBite/
│   ├── Dockerfile
│   ├── app.js
│   ├── docker-compose.yml
│   ├── nginx.conf
│   └── package.json
├── 3_DataFlow/
│   ├── Dockerfile
│   ├── app.py
│   ├── docker-compose.yml
│   ├── nginx.conf
│   └── requirements.txt
└── README.md
```
