# 🗺️ Roadmap — Catálogo Luzi Trame

Mapa de melhorias do projeto, da versão original (arquivo único `cat_logo_terracota.html`) até a evolução futura.

---

## ✅ Fase 1 — Arquitetura (concluída)

| Melhoria | Antes | Depois |
|---|---|---|
| Separação de responsabilidades | HTML + CSS + JS + dados em 1 arquivo de 630 linhas | `index.html` + `styles.css` + `config.js` + `data.js` + `main.js` |
| Nome do arquivo | `cat_logo_terracota.html` | `index.html` (padrão web / obrigatório p/ GitHub Pages) |
| Configuração da marca | Número do WhatsApp solto no meio do script | `config.js` centraliza WhatsApp, marca e caminhos |
| Dados do catálogo | Misturados com a lógica de renderização | `data.js` isolado — leigos conseguem editar produtos |
| Imagens | URLs externas hardcoded | Pastas por categoria (`images/<slug>/`) com resolução automática de caminho |
| Fotos ausentes | Ícone de imagem quebrada | Placeholder SVG elegante na identidade da marca |
| Proporção de fotos | Dependia da foto enviada | Qualquer foto é cortada para 3:4 (produtos) e tela cheia (hero) sem distorção |
| Preços | String manual (`"R$ 120,00"`) | Número puro formatado com `Intl.NumberFormat` pt-BR |
| Hero | 3 slides duplicados no HTML | Data-driven: array `heroSlides` gera slides e indicadores |
| Documentação | Inexistente | `README.md` + README em cada pasta de imagens |

## ✅ Fase 2 — Qualidade sênior (concluída)

### SEO
- [x] `meta description`, `theme-color` e favicon (SVG inline, sem request extra)
- [x] Open Graph + Twitter Card (preview bonito ao compartilhar no WhatsApp/Instagram)
- [x] Dados estruturados JSON-LD (`ItemList` de `Product`) gerados automaticamente do catálogo — Google entende os produtos e preços

### Acessibilidade
- [x] Indicadores do carrossel viram `<button>` com `aria-label` (antes: `<div>` não focável)
- [x] Skip link "Pular para o catálogo" para navegação por teclado
- [x] `:focus-visible` consistente na paleta da marca
- [x] `prefers-reduced-motion`: desliga Ken Burns, transições e autoplay do carrossel
- [x] Alts descritivos e landmarks semânticos (`nav`, `header`, `main`, `footer`)
- [x] Botão "Encomendar" com `aria-label` incluindo o nome do produto

### Performance
- [x] Scripts com `defer` (não bloqueiam a renderização)
- [x] Render com `DocumentFragment` + HTML montado de uma vez (antes: `innerHTML +=` em loop, re-parse O(n²))
- [x] `fetchpriority="high"` no 1º slide do hero; `loading="lazy"` no restante
- [x] Scroll listener `{ passive: true }`
- [x] `aspect-ratio` reserva o espaço das imagens (zero layout shift)

### Segurança
- [x] Escape de HTML em todos os dados renderizados (proteção XSS caso os dados venham de fonte externa no futuro)
- [x] `rel="noopener noreferrer"` nos links externos

### Robustez / UX
- [x] Carrossel pausa quando a aba fica oculta (`visibilitychange`) e no hover
- [x] Footer com marca, contato via WhatsApp e copyright com ano automático
- [x] `<noscript>` com aviso amigável
- [x] Placeholder de imagem com fallback via evento `error`

## 🔜 Fase 3 — Evoluções futuras (mapeadas)

Em ordem sugerida de prioridade:

1. **Fotos reais** — substituir os mocks do Unsplash pelas fotos dos produtos nas pastas de categoria (basta trocar o campo `img` — ver README).
2. **Galeria por produto** — múltiplas fotos por produto com modal/lightbox de detalhe.
3. **Swipe no carrossel** — gesto de arrastar no mobile (touch events ou biblioteca leve).
4. **Busca e filtros** — filtrar por categoria e faixa de preço; útil quando o catálogo passar de ~20 itens.
5. **Otimização automática de imagens** — GitHub Action que gera WebP + `srcset` responsivo a cada push de fotos novas.
6. **Domínio próprio** — ex.: `luzitrame.com.br` apontando para o GitHub Pages (CNAME).
7. **Analytics leve** — Plausible ou GA4 para saber quais produtos geram mais cliques em "Encomendar".
8. **PWA** — manifest + service worker para o catálogo abrir offline e ser "instalável" no celular da cliente.
9. **Gerador estático** — migrar para Astro/Eleventy **somente se** o catálogo crescer muito (centenas de itens, várias páginas); hoje seria complexidade desnecessária.

---

*Última atualização: julho/2026.*
