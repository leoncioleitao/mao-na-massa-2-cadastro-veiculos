# Mão na Massa 2 — Cadastro de veículos

Aplicação React para cadastro de veículos, desenvolvida com Vite e baseada nos requisitos do enunciado.

## Requisitos implementados

- Formulário de cadastro com placa, marca, modelo, ano, cor, tipo, combustível e quilometragem.
- Validação dos campos durante a digitação usando `useState` e `onChange`.
- `useEffect` observa as alterações do formulário, atualiza os erros e determina se os dados estão válidos.
- O botão de gerar requisição POST só fica habilitado quando todos os dados são válidos.
- Ao enviar, a aplicação monta e exibe o método POST, um endpoint ilustrativo e o JSON do veículo.
- Não existe backend: a requisição é apenas demonstrada na interface, conforme permite o enunciado.

## Como executar no VS Code

É necessário ter Node.js e npm instalados.

```bash
npm install
npm run dev
```

Abra no navegador o endereço local apresentado pelo Vite (normalmente `http://localhost:5173`).

Para testar a versão de produção:

```bash
npm run build
npm run preview
```

## Publicar no GitHub

1. Crie um repositório vazio no GitHub.
2. Abra o terminal dentro desta pasta.
3. Execute:

```bash
git init
git add .
git commit -m "Mao na Massa 2 - cadastro de veiculos"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git
git push -u origin main
```

Substitua a URL do exemplo pela URL do seu repositório.

## Publicar na Vercel (pontuação extra)

1. Entre em https://vercel.com/ e conecte sua conta GitHub.
2. Clique em **Add New → Project** e importe o repositório.
3. A Vercel normalmente identifica o Vite automaticamente.
4. Confirme o comando de build `npm run build` e a pasta de saída `dist`.
5. Clique em **Deploy**. Ao final, copie o endereço público gerado.

## Hooks utilizados

- **useState:** guarda os valores digitados, os erros de validação, o estado de validade e a visualização da requisição.
- **onChange:** atualiza o estado do formulário a cada alteração feita pelo usuário.
- **useEffect:** observa `vehicle`, executa a validação e habilita ou desabilita o botão conforme o resultado.

## Observação sobre a placa

A validação aceita o padrão Mercosul (`ABC1D23`) e o padrão antigo (`ABC1234`).
