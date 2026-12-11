# CVPro Mozambique — Next.js

Plataforma gratuita para criar currículos e cartas de apresentação profissionais, pensada para candidatos em Moçambique.

## Stack
- Next.js 15 (App Router)
- React 19
- Exportação estática para GitHub Pages
- CSS responsivo
- Armazenamento local no navegador (localStorage)

## Funcionalidades
- Cinco modelos: Clássico, Essencial, Editorial, Signature e ATS Essencial.
- Currículos para primeiro emprego, perfis gerais, técnicos, académicos e criativos.
- Pré-visualização em tempo real.
- Competências e idiomas selecionáveis, com opção de adicionar itens personalizados.
- Nível de proficiência por idioma.
- Fotografia opcional, processada e guardada no navegador.
- Carta de apresentação.
- Comparação local de palavras-chave com anúncio de emprego.
- Exportação para PDF através da impressão do navegador.
- Exportação visual e versão ATS.
- Interface em português e inglês.
- Layout adaptável a telemóveis e computadores.

## Executar localmente
Requer Node.js 20.9 ou superior.

```bash
npm install
npm run dev
```

Abre http://localhost:3000.

## Compilar
```bash
npm run build
```

A compilação gera a pasta `out/`, pronta para alojamento estático.

## Publicação
O GitHub Actions compila o Next.js e publica a pasta `out/` no GitHub Pages.

Endereço público: https://maulana-dev914.github.io/-cvpro-mozambique/

O projeto usa `basePath` para o caminho do repositório no GitHub Pages e `trailingSlash` para compatibilidade com alojamento estático.

## Privacidade e limitações
- Os dados do currículo e da carta permanecem no armazenamento local do navegador.
- Não existe conta, sincronização, base de dados ou backend nesta versão.
- Limpar os dados do navegador pode apagar currículos guardados.
- A comparação de vagas é lexical e simples; não é IA e não prevê contratação.
- Nenhum modelo garante aprovação num sistema ATS.
- O PDF é produzido pela função de impressão do navegador; escolhe “Guardar como PDF” e papel A4.

## Estrutura
- `app/`: rotas e layout do Next.js.
- `src/App.jsx`: construtor CVPro (componente cliente).
- `app/globals.css`: identidade visual e estilos responsivos.
- `legacy/`: versão HTML anterior, preservada para referência.
