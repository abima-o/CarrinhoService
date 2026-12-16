# Atividade de carrinho — Loja IFRN

Este pacote combina o frontend Angular 22 fornecido pelo professor com o backend Express original. O frontend consulta `http://localhost:3000/produtos`.

## Como executar

Abra dois terminais.

**Backend**

```bash
cd backend
npm install
node --experimental-strip-types loja.ts
```

**Frontend**

```bash
cd frontend
npm install
npm start
```

Acesse `http://localhost:4200/`.

## Serviço de carrinho

- `frontend/src/app/models/item.ts`: tipo Item com `id`, `produto` e `quantidade`; Produto reutiliza o tipo da loja.
- `frontend/src/app/services/carrinho-service.ts`: signal `itens`, computed `qtdItens` e `totalCompra`, métodos `adicionarItem`, `aumentarQuantidade`, `diminuirQuantidade`, `removerItem` e `obterTotalCompra`.
- `frontend/src/app/inicio` e `frontend/src/app/produto-detalhe`: pontos existentes de inclusão de produtos.
- O estado do carrinho é persistido em `localStorage`.

## Validação

No frontend: `npm run build` e `npm test -- --watch=false`.
