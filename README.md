# TRAMA Platform (`v0.1.0`)

**TRAMA — Soluções inteligentes para pequenos negócios.**

> Transformamos necessidades reais em soluções executáveis, combinando inteligência artificial, automação e capacidade humana.

## Objetivo da versão 0.1.0

Esta primeira versão estabelece a identidade visual, a arquitetura front-end inicial e a base institucional do projeto **TRAMA** no repositório `trama-platform`. O foco é apresentar o conceito de forma clara, responsiva e acessível antes da implementação de integrações de backend, banco de dados ou APIs de IA.

## Tecnologias utilizadas

- **HTML5** semântico
- **CSS3** modular com variáveis CSS e layout *mobile-first*
- **JavaScript puro** sem frameworks ou etapa de *build*
- **PWA base** (`manifest.json` e `sw.js` com caminhos relativos para GitHub Pages)

## Estrutura dos arquivos

Todos os arquivos estão diretamente na raiz para facilitar a administração inicial pelo celular:

- `index.html` — Página inicial com posicionamento, problema, proposta de valor e áreas previstas.
- `solucoes.html` — Áreas futuras de atuação e destaque do primeiro estudo (catálogos comerciais).
- `como-funciona.html` — Fluxo conceitual em 8 etapas da entrada à entrega verificável.
- `sobre.html` — Origem da ideia, propósito, princípios e visão de longo prazo.
- `contato.html` — Formulário estruturado com validação local (sem envio ativo).
- `style.css` — Identidade visual, paleta, tipografia e responsividade.
- `app.js` — Menu mobile acessível, destaque de rota ativa, animações e validação de formulário.
- `manifest.json` — Manifesto inicial da PWA.
- `sw.js` — Service Worker para cache dos arquivos estáticos.
- `README.md` — Documentação principal do projeto.
- `ROADMAP.md` — Planejamento evolutivo por fases.

## Como executar localmente

Como o projeto não utiliza Node.js nem ferramentas de *build*, basta servir os arquivos com qualquer servidor HTTP simples (necessário para testar o Service Worker):

```bash
python3 -m http.server 8000
```

Depois, acesse `http://localhost:8000` no navegador.

## Como publicar pelo GitHub Pages

1. Crie o repositório `trama-platform` no GitHub e envie todos os arquivos para a raiz da branch `main`.
2. No repositório, acesse **Settings → Pages**.
3. Em **Build and deployment → Source**, selecione **Deploy from a branch**.
4. Escolha a branch **`main`** e a pasta **`/ (root)`**, depois clique em **Save**.
5. Aguarde a publicação e acesse o link gerado pelo GitHub Pages.

## Como atualizar o projeto

1. Edite os arquivos necessários na branch `main`.
2. Sempre que alterar `HTML`, `CSS` ou `JS`, atualize a constante `CACHE_NAME` em `sw.js` (ex.: `trama-platform-v0.1.1`) para garantir que os navegadores baixem a versão mais recente.
3. **Como adicionar ícones da PWA futuramente:** gere arquivos PNG `192x192` e `512x512` na raiz (ex.: `icon-192.png` e `icon-512.png`), adicione-os ao array `"icons"` em `manifest.json` e inclua seus caminhos em `ASSETS_TO_CACHE` no `sw.js`.

## Limitações conhecidas (`v0.1.0`)

- Não há login, autenticação, banco de dados ou painel administrativo.
- Não há integração com APIs de inteligência artificial nem processamento automatizado ativo.
- O formulário de contato realiza apenas validação local no navegador e **não envia nem armazena mensagens**.
- As áreas de atuação e divisões conceituais (`TRAMA SOLUTIONS`, `TRAMA ENGINE`, `TRAMA NETWORK`) representam visão planejada e não serviços já disponíveis.
