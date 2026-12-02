# Mão na Massa 2 — Cadastro de Veículos

## Apresentação do projeto

Desenvolvi esta aplicação como parte da atividade **Mão na Massa 2**, da unidade curricular de Desenvolvimento Web III, utilizando React e Vite.

O objetivo do projeto foi colocar em prática os conhecimentos adquiridos durante as aulas, desenvolvendo um formulário para cadastro de veículos, com validação dos dados em tempo real e demonstração de uma requisição HTTP utilizando o método POST.

## Funcionalidades desenvolvidas

Durante o desenvolvimento da aplicação, implementei as seguintes funcionalidades:

- Formulário para cadastro de veículos.
- Campos para placa, marca, modelo, ano de fabricação, cor, tipo de veículo, combustível e quilometragem.
- Validação das informações enquanto os dados são digitados.
- Identificação e apresentação de mensagens de erro nos campos inválidos.
- Habilitação do botão de cadastro somente quando todos os campos estiverem preenchidos corretamente.
- Geração e apresentação de uma requisição POST com os dados do veículo em formato JSON.
- Opção para copiar o conteúdo do JSON gerado.

## Tecnologias e recursos utilizados

Para desenvolver este projeto, utilizei:

- **React:** construção da interface da aplicação.
- **JavaScript:** implementação da lógica e das validações.
- **Vite:** criação e execução do ambiente de desenvolvimento.
- **CSS:** estilização e organização visual da aplicação.
- **HTML:** estrutura inicial da página.

## Aplicação dos Hooks do React

Durante o desenvolvimento, utilizei os seguintes recursos do React:

**useState**

Utilizei o hook `useState` para armazenar e controlar os dados preenchidos no formulário, as mensagens de validação e o estado de habilitação do botão de cadastro.

**onChange**

Utilizei o evento `onChange` para identificar as alterações realizadas nos campos e atualizar os respectivos valores no estado da aplicação.

**useEffect**

Utilizei o hook `useEffect` para monitorar as alterações nos dados do formulário, executar as validações e verificar se todas as informações estão corretas. Dessa forma, o botão de cadastro é habilitado somente quando os dados são válidos.

## Como executar a aplicação

Para executar o projeto localmente, é necessário ter o Node.js e o npm instalados.

1. Abra a pasta do projeto no Visual Studio Code.
2. Abra o terminal integrado.
3. Execute o comando para instalar as dependências:

```bash
npm install
```

4. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

5. Abra no navegador o endereço apresentado pelo Vite, normalmente:

```text
http://localhost:5173
```

## Demonstração da requisição POST

Ao preencher corretamente todos os campos e clicar em **Gerar requisição POST**, a aplicação apresenta uma demonstração da requisição que poderia ser enviada a um endpoint REST.

Os dados são organizados em formato JSON, permitindo visualizar a estrutura das informações que seriam transmitidas ao servidor.

Conforme solicitado no enunciado da atividade, não implementei um backend, pois o objetivo é demonstrar a construção da requisição e a organização dos dados.

## Considerações finais

Com o desenvolvimento desta atividade, coloquei em prática os conhecimentos sobre componentes React, gerenciamento de estados, eventos JavaScript, Hooks e validação de formulários.

O projeto me permitiu compreender melhor como utilizar `useState`, `useEffect` e `onChange` na construção de aplicações interativas, além de trabalhar com a estruturação de dados em JSON para uma possível comunicação com serviços REST.

**Desenvolvimento Web III — Curso Técnico em Informática para Internet | IFSC**
