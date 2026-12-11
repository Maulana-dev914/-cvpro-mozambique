# CVPro Mozambique 2.0 — React + Vite

A versão 2.0 está em desenvolvimento isolado na branch `v2-react-foundation`. A versão anterior continua preservada na branch `main`. **Não promover para produção antes da validação funcional e da compilação.**

## Executar localmente

Requisitos: Node.js 22 ou superior.

```bash
npm install
npm run dev
```

Para gerar a versão estática:

```bash
npm run build
npm run preview
```

## Funcionalidades migradas / implementadas

- Interface React responsiva com navegação por etapas.
- Dados pessoais e perfil profissional.
- Experiência profissional e formação com entradas repetíveis.
- Lista de competências selecionáveis e competências personalizadas.
- Lista de idiomas, níveis de proficiência e idiomas personalizados.
- Cinco estilos iniciais de currículo: Clássico, Essencial, Editorial, Signature e ATS Essencial.
- Pré-visualização reativa do currículo.
- Gravação automática no armazenamento local do navegador.
- Carta de apresentação com campos próprios, pré-visualização e impressão.
- Assistente de tipo de currículo e método de entrega: plataforma/ATS, email, físico ou híbrido.
- Fotografia opcional para os modelos visuais (máximo 2 MB; excluída do ATS).
- Orientações para impressão e entrega física.
- Comparação local de palavras-chave entre o anúncio e o perfil.
- Interface inicial em português e inglês.
- Exportação de PDF A4 pelo navegador, com versão visual e versão simplificada ATS em separado quando a entrega é por plataforma ou híbrida.
- Configuração Vite com caminhos relativos para alojamento estático.

## Limitações importantes

- A análise de vagas é lexical e simples; não é IA, não é avaliação semântica e não prevê contratação.
- A tradução inglesa cobre os principais fluxos, mas ainda precisa de revisão completa de todos os rótulos e conteúdos do documento exportado.
- Os modelos são uma primeira implementação visual; a versão ATS tem uma exportação monocromática e sem fotografia, mas precisa de testes com sistemas reais de recrutamento e revisão de paginação.
- A carta de apresentação ainda precisa de revisão do texto em inglês e de opções de modelos.
- O armazenamento local não sincroniza entre dispositivos. Os dados podem desaparecer se o utilizador limpar os dados do navegador.
- Fotografias e currículos podem conter dados pessoais. O utilizador deve evitar dispositivos partilhados e remover os dados após utilização, se necessário.
- Não há backend, contas, base de dados ou envio de documentos para um servidor.

## Validação e publicação

O workflow `.github/workflows/react-v2-check.yml` está preparado para executar `npm install` e `npm run build`. O GitHub Actions concluiu com sucesso a compilação (`npm install` e `npm run build`) após as alterações de exportação visual/ATS. A validação em navegadores e a impressão física continuam pendentes.

A V2 **não está publicada nem substituiu a versão principal**. Antes da promoção, validar:
1. Compilação Vite no GitHub Actions.
2. Formulários e gravação/recuperação em Chrome desktop e Android.
3. Exportação PDF A4, versão visual, versão ATS e quebra de páginas.
4. Modelos ATS e visuais, com e sem fotografia.
5. Fluxos completos em português e inglês.
6. Acessibilidade, validação dos campos e tratamento de dados locais.

A versão HTML anterior está preservada na branch de desenvolvimento em `legacy/index.html`, com os seus ficheiros originais.
