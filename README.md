# SoftStore

Protótipo de loja de software com catálogo, busca, temas e carrinho em memória.

## Como explorar

Filtre o catálogo, adicione duas unidades do mesmo item e abra `/cart` para alterar a quantidade ou remover o produto.

## Desenvolvimento local

O projeto usa React, TypeScript e Vite. Use Node.js 22.13+ e npm. Na raiz do repositório, execute

```sh
cd web
npm ci --legacy-peer-deps
```

Inicie com `npm run dev` e abra o endereço indicado pelo terminal.

## Onde alterar

- [Estrutura da aplicação](web/src/App.tsx)
- [`src/store/useStore.ts`](web/src/store/useStore.ts)
- [Dependências e comandos](web/package.json)

O estado é local e reinicia ao recarregar. Os produtos são exemplos. A demonstração termina no carrinho, sem cobrança.

## Validação e publicação

Use `npm run lint` para verificar o código. Gere a versão de produção com `npm run build`. Publique o conteúdo de `dist/`. Configure o servidor para devolver `index.html` ao abrir uma rota do aplicativo diretamente.
