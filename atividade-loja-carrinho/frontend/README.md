# Info4mLojaFrontend

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.0.7.

## Atividade: carrinho de compras

Na listagem de produtos (`src/app/inicio`), o botão **Adicionar ao carrinho** chama o `CarrinhoService`. Se o produto já estiver no carrinho, sua quantidade é incrementada. O componente `Carrinho` exibe a contagem total de unidades.

O serviço mantém os itens em um `signal` e calcula a contagem (`qtdItens`) e o valor (`totalCompra`) com `computed`. Ele permite adicionar, aumentar, diminuir e remover itens, além de obter o total por `obterTotalCompra()`. Quando a quantidade chega a zero ao diminuir, o item é removido. Os testes cobrem esses comportamentos.

Para executar a aplicação, inicie primeiro o backend Express na porta 3000 e depois use `npm install` e `npm start` neste projeto. A aplicação Angular fica disponível em `http://localhost:4200/`.

Para validar a solução, execute `npm run build` e `npm test`.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
