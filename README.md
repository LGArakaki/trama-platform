# TRAMA Platform (`v0.1.2`)

**TRAMA — Soluções inteligentes para pequenos negócios.**

> Transformamos necessidades reais em soluções executáveis, combinando inteligência artificial, automação e capacidade humana.

## Objetivo da versão 0.1.2

Atualização corretiva e de qualidade sobre a versão `0.1.1`, mantendo integralmente a identidade visual e a proposta institucional:
- Isolamento seguro de cache no Service Worker com prefixo exclusivo `trama-platform-`, `event.waitUntil()` e cache apenas de respostas HTTP válidas (`200 OK`).
- Melhoria progressiva nas animações `.reveal` (conteúdo 100% visível mesmo sem JavaScript ou em caso de falha).
- Ícones PWA completos (`icon.svg`, `icon-192.png` e `icon-512.png`) declarados no `manifest.json`.
- Clareza reforçada no formulário de contato de que a validação local não realiza envio nem armazenamento.

## Tecnologias utilizadas

- **HTML5** semântico
- **CSS3** modular com variáveis CSS e layout *mobile-first*
- **JavaScript puro** sem frameworks ou etapa de *build*
- **PWA** (`manifest.json`, `icon.svg`, `icon-192.png`, `icon-512.png` e `sw.js` com caminhos relativos para GitHub Pages)

## Estrutura dos arquivos

Todos os arquivos estão diretamente na raiz para facilitar a administração pelo celular:

- `index.html` — Página inicial com posicionamento, orquestração visual e seção demonstrativa *Da necessidade à solução*.
- `solucoes.html` — Áreas futuras de atuação e destaque do primeiro estudo (catálogos comerciais).
- `como-funciona.html` — Fluxo conceitual em 8 etapas da entrada à entrega verificável.
- `sobre.html` — Origem da ideia, propósito e distinção clara entre o que existe, o que está em estudo e o planejamento futuro.
- `contato.html` — Formulário estruturado com validação local explícita (envio desativado).
- `style.css` — Identidade visual, contraste, responsividade e animações progressivas.
- `app.js` — Menu mobile acessível, destaque de rota ativa, animações seguras e validação de formulário.
- `manifest.json` — Manifesto da PWA com ícones SVG e PNG.
- `icon.svg`, `icon-192.png`, `icon-512.png` — Identidade visual de ícones para navegador e PWA.
- `sw.js` — Service Worker (`trama-platform-v0.1.2`) com *Network-First* para HTML e *Cache-First* para ativos estáticos.
- `README.md` — Documentação principal do projeto.
- `ROADMAP.md` — Planejamento evolutivo por fases.

## Como executar localmente

```bash
python3 -m http.server 8000
```

Depois, acesse `http://localhost:8000` no navegador.

## Como publicar pelo GitHub Pages

1. Envie todos os arquivos para a raiz da branch `main` do repositório `trama-platform`.
2. Acesse **Settings → Pages**.
3. Em **Source**, selecione **Deploy from a branch**, escolha `main` e `/ (root)` e salve.

## Limitações conhecidas (`v0.1.2`)

- Não há login, autenticação, banco de dados ou painel administrativo.
- Não há integração com APIs de inteligência artificial nem processamento automatizado ativo.
- O formulário de contato realiza apenas validação local no navegador e **não envia, recebe nem armazena mensagens**.
- O exemplo apresentado na seção *Da necessidade à solução* é ilustrativo e não representa um cliente real.
