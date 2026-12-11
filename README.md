# CVPro Mozambique — MVP 1.3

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

## Identidade visual CVPro — versão 1.3
- Família de modelos com identidade visual própria: ATS Essencial, CVPro Clássico, CVPro Editorial, CVPro Essencial e CVPro Signature.
- Modelos Editorial e Signature com composição de duas colunas e fotografia opcional.
- Paleta proprietária verde-floresta, azul profundo e dourado suave, com variações discretas por objetivo profissional.
- Pré-visualizações redesenhadas para comunicar as diferenças entre os modelos.

## Novidades da versão 1.2
- Assistente para escolher o método de candidatura: plataforma ATS, email, entrega física ou candidatura híbrida.
- Recomendação de modelo com base no método de entrega.
- Modelo ATS simples, sem fotografia e com estrutura de uma coluna.
- Modelos visuais para entrega presencial e portefólio, incluindo opção de fotografia profissional.
- Fotografia redimensionada no próprio navegador e guardada localmente; não é enviada para servidor.
- Modo híbrido para preparar uma versão ATS e outra visual com os mesmos dados.
- Guia de impressão e preparação de envelope A4 para entrega presencial.

## Notas importantes
- A fotografia é opcional; as instruções da empresa e as regras aplicáveis à candidatura têm prioridade.
- Nenhum modelo garante aprovação num ATS. A leitura depende do software, do ficheiro e das regras de cada recrutador.
- No modo híbrido, escolhe a versão ATS ou visual antes de exportar. A versão ATS oculta a fotografia.
- A imagem é comprimida no navegador antes de ser guardada. Se o armazenamento local estiver cheio, remove a fotografia ou utiliza uma imagem menor.


## Publicação no GitHub Pages

O projeto é estático e pode ser publicado gratuitamente a partir deste repositório público.

1. Abre **Settings → Pages** no repositório.
2. Em **Build and deployment → Source**, seleciona **GitHub Actions**.
3. Guarda a configuração.
4. Abre o separador **Actions** e acompanha a execução **Deploy CVPro Mozambique to GitHub Pages**.
5. Quando a execução terminar com sucesso, consulta **Settings → Pages → Visit site**.

O workflow em `.github/workflows/deploy.yml` publica automaticamente cada atualização feita na branch `main`. O ficheiro `.nojekyll` evita processamento Jekyll desnecessário.

A publicação ainda depende de ativar GitHub Pages nas definições do repositório e de uma execução de deployment concluída com sucesso.
