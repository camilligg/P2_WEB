## Como rodar

### 1. Backend (Web Service)

```bash
cd backend
npm install
npm start
```

O servidor sobe em `http://localhost:3000`. O banco SQLite roda em
memória e já é populado automaticamente, na inicialização, com as 6
poções de exemplo do enunciado (Blue Sky, Perfume Misterioso, Pinus,
Beleza Eterna, Arco Íris e Caldeirão das Verdades Secretas).

> Como o banco é em memória, os dados cadastrados/excluídos pela página
> administrativa duram enquanto o servidor estiver rodando — ao reiniciar,
> ele volta ao estado inicial com as 6 poções de exemplo.

### 2. Frontend

O frontend faz requisições `fetch` para `http://localhost:3000`, então é
recomendado servir os arquivos por um servidor estático (em vez de abrir
o `index.html` direto com duplo clique) para evitar restrições do
navegador com origem `file://`. Algumas opções simples:

**Usando a extensão Live Server do VS Code:**
Botão direito em `frontend/index.html` → "Open with Live Server".

**Ou usando http-server via npx:**
```bash
cd frontend
npx http-server . -p 5500
```

Depois acesse:
- Loja: `http://localhost:5500/index.html`
- Administração: `http://localhost:5500/admin.html`


