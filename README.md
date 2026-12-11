# CVPro Mozambique — MVP 1.1

Gerador bilingue de currículos e cartas de apresentação, feito com HTML, CSS e JavaScript puro.

## Funcionalidades
- Construtor de CV com perfil, experiência, formação, competências e idiomas.
- Três modelos: clássico, moderno e minimalista.
- Carta de apresentação com pré-visualização.
- Análise local de correspondência de palavras-chave entre CV e anúncio de emprego.
- Sugestões de melhoria sem inventar experiência ou qualificações.
- Transferência do título da vaga e empresa para o construtor de carta.
- Interface em português e inglês.
- Pré-visualização em tempo real.
- Gravação automática no armazenamento local do navegador.
- Exportação para PDF através da função Imprimir do navegador.
- Layout responsivo para telemóvel e computador.

## Como executar
1. Abre `index.html` num navegador moderno.
2. Para desenvolvimento, podes usar a extensão Live Server do VS Code ou executar um servidor HTTP local.

Não necessita de Node.js, base de dados, API ou chave de serviço.

## Privacidade
Os dados do CV e da carta são guardados no `localStorage` do navegador. Não são enviados para um servidor nesta versão. Evita utilizar computadores públicos ou partilhados; usa o botão Limpar quando terminares.

## Exportar PDF
Clica em “Exportar CV em PDF” e escolhe “Guardar como PDF” na janela de impressão. Selecciona papel A4 e activa os gráficos de fundo se o navegador disponibilizar essa opção.

## Limitações
- A exportação usa a função de impressão do navegador; o utilizador escolhe “Guardar como PDF”.
- Não existe sincronização entre dispositivos nem recuperação de dados após limpeza do navegador.
- Ainda não existe conta de utilizador, pagamento, painel administrativo ou envio de candidaturas.
- A tradução da interface muda entre português e inglês; o conteúdo escrito pelo utilizador não é traduzido automaticamente.
- A adaptação à vaga é uma análise local por palavras-chave, não uma IA nem uma previsão de contratação.

## Adaptação à vaga
A análise compara um conjunto inicial de competências e termos profissionais com o texto do CV e o anúncio colado pelo utilizador. A percentagem é apenas uma estimativa de correspondência lexical. Termos não encontrados são sugestões para rever, nunca qualificações a adicionar automaticamente.
