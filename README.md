# TRAMA Platform (`v0.1.1`)

**TRAMA — Soluções inteligentes para pequenos negócios.**

> Transformamos necessidades reais em soluções executáveis, combinando inteligência artificial, automação e capacidade humana.

## Objetivo da versão 0.1.1

Refinamento visual, melhoria da experiência mobile e maior clareza institucional da proposta do projeto **TRAMA** no repositório `trama-platform`, incluindo uma demonstração conceitual ilustrativa do fluxo de trabalho e atualização da estratégia de cache da PWA.

## Tecnologias utilizadas

- **HTML5** semântico
- **CSS3** modular com variáveis CSS e layout *mobile-first*
- **JavaScript puro** sem frameworks ou etapa de *build*
- **PWA base** (`manifest.json`, `icon.svg` e `sw.js` com caminhos relativos para GitHub Pages)

## Estrutura dos arquivos

Todos os arquivos estão diretamente na raiz para facilitar a administração pelo celular:

- `index.html` — Página inicial com posicionamento, orquestração visual e seção demonstrativa *Da necessidade à solução*.
- `solucoes.html` — Áreas futuras de atuação e destaque do primeiro estudo (catálogos comerciais).
- `como-funciona.html` — Fluxo conceitual em 8 etapas da entrada à entrega verificável.
- `sobre.html` — Origem da ideia, propósito e distinção clara entre o que existe, o que está em estudo e o planejamento futuro.
- `contato.html` — Formulário estruturado com validação local (sem envio ativo).
- `style.css` — Identidade visual refinada, contraste aprimorado e responsividade.
- `app.js` — Menu mobile acessível, destaque de rota ativa, animações e validação de formulário.
- `manifest.json` — Manifesto inicial da PWA com ícone vetorial (`icon.svg`).
- `icon.svg` — Ícone vetorial oficial do TRAMA para favicon e PWA.
- `sw.js` — Service Worker (`v0.1.1`) com estratégia *Network-First* para HTML e *Cache-First* para ativos estáticos.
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

## Limitações conhecidas (`v0.1.1`)

- Não há login, autenticação, banco de dados ou painel administrativo.
- Não há integração com APIs de inteligência artificial nem processamento automatizado ativo.
- O formulário de contato realiza apenas validação local no navegador e **não envia nem armazena mensagens**.
- O exemplo apresentado na seção *Da necessidade à solução* é ilustrativo e não representa um cliente real.
