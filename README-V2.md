# CVPro Mozambique 2.0 — React + Vite

Esta versão está em desenvolvimento isolado na branch `v2-react-foundation`. A versão estável anterior permanece na branch `main`.

## Executar localmente

1. Instalar Node.js 22 ou superior.
2. Na pasta do projeto, executar `npm install`.
3. Executar `npm run dev`.
4. Abrir o endereço local apresentado pelo Vite.

## Funcionalidades já iniciadas

- Interface React com navegação por etapas.
- Dados pessoais e perfil profissional.
- Experiência profissional e formação com entradas repetíveis.
- Seleção de competências por lista, com competências personalizadas.
- Seleção de idiomas e nível de domínio, com idiomas personalizados.
- Cinco estilos iniciais de apresentação.
- Pré-visualização reativa.
- Gravação automática local no navegador.
- Estilos responsivos e primeira configuração de impressão A4.

## Ainda por migrar / validar

- Construtor de carta de apresentação.
- Assistente de finalidade e método de candidatura (ATS, email, físico e híbrido).
- Fotografia opcional.
- Análise local de correspondência com anúncios de emprego.
- Tradução completa português/inglês.
- Testes reais de impressão e paginação PDF em Chrome Android e desktop.
- Testes de acessibilidade, validação de formulários e recuperação de dados.

## Publicação

O workflow `.github/workflows/react-v2-check.yml` valida a compilação. A V2 **não é publicada no GitHub Pages nesta fase**. Só será promovida para a branch principal depois dos testes e da migração das funcionalidades essenciais.

A versão HTML anterior foi preservada em `legacy/index.html` e continua a usar os ficheiros de suporte originais.
