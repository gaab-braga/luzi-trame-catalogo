# Luzi Trame — Catálogo Coleção Terracota

Catálogo online de bolsas artesanais com pedido via WhatsApp. Site estático (HTML/CSS/JS puro), sem build e sem dependências — hospedado no GitHub Pages.

## Estrutura do projeto

```
catalogo/
├── index.html              → estrutura da página (raramente precisa editar)
├── assets/
│   ├── css/styles.css      → todo o visual do site
│   └── js/
│       ├── config.js       → ⚙️ WhatsApp e dados da marca (EDITE AQUI)
│       ├── data.js         → 🛍️ produtos, preços e slides (EDITE AQUI)
│       └── main.js         → motor de renderização (não precisa editar)
├── images/
│   ├── hero/               → fotos do carrossel de abertura
│   ├── bolsas-clutch/      → fotos apenas das Bolsas Clutch
│   ├── bolsas-pequenas/    → fotos apenas das Bolsas Pequenas
│   └── bolsas-tote-premium/→ fotos apenas das Bolsas Tote & Premium
└── ROADMAP.md              → mapa de melhorias do projeto
```

## Tarefas do dia a dia

### 🟢 Trocar o número do WhatsApp
Edite `assets/js/config.js` — o número está em **um único lugar**:
```js
whatsappNumber: "5511999999999", // DDI + DDD + número, só dígitos
```

### 🟢 Adicionar a foto de um produto
1. Salve a foto na pasta da categoria certa (ex.: foto de bolsa premium → `images/bolsas-tote-premium/`).
2. Em `assets/js/data.js`, coloque só o nome do arquivo no campo `img` do produto:
   ```js
   img: "bolsa-cielo.jpg",
   ```
O site monta o caminho sozinho (`images/<pasta-da-categoria>/<arquivo>`), corta a foto para a proporção 3:4 do layout sem distorcer e, se o arquivo não existir, mostra um placeholder elegante da marca. As URLs atuais (Unsplash) são apenas exemplo/mock.

### 🟢 Adicionar um produto novo
Em `assets/js/data.js`, copie um bloco de produto dentro da categoria desejada e ajuste:
```js
{
    name: "Bolsa Nova",
    price: 199.9,                 // número puro — o "R$" é automático
    desc: "Descrição curta do produto.",
    img: "bolsa-nova.jpg",        // arquivo salvo na pasta da categoria
    details: ["Material: ...", "Medidas: ..."],
},
```

### 🟢 Adicionar uma categoria nova
1. Em `assets/js/data.js`, adicione um bloco em `catalogData` com `category`, `slug` e `products`.
2. Crie a pasta de imagens com o **mesmo nome do slug**: `images/<slug>/`.

## Rodar localmente

Basta abrir o `index.html` no navegador, ou servir a pasta:
```powershell
python -m http.server 8000   # ou: npx serve
```

## Deploy

Publicado via **GitHub Pages** (branch `main`, raiz). Qualquer `git push` na `main` republica o site automaticamente em ~1 minuto.
