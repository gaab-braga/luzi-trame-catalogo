/* ==========================================================================
   Luzi Trame — motor de renderização do catálogo
   (Não é preciso editar este arquivo para adicionar produtos ou fotos:
    use assets/js/data.js e assets/js/config.js.)
   ========================================================================== */

(function () {
    "use strict";

    /* ---------------------------------------------------------------------
       Utilitários
       --------------------------------------------------------------------- */

    // Evita injeção de HTML a partir dos dados do catálogo.
    function escapeHTML(value) {
        return String(value)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    const priceFormatter = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
    });

    function formatPrice(price) {
        return typeof price === "number" ? priceFormatter.format(price) : String(price);
    }

    // URL completa é usada como está; nome de arquivo é resolvido para a
    // subpasta da categoria em images/ (ver convenção em data.js).
    function resolveImage(img, folder) {
        if (!img) return PLACEHOLDER_IMG;
        if (/^https?:\/\//i.test(img) || img.startsWith("data:")) return img;
        return `${CONFIG.imagesBasePath}/${folder}/${img}`;
    }

    // Placeholder na identidade da marca para fotos ausentes/quebradas.
    const PLACEHOLDER_SVG = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800">
            <rect width="600" height="800" fill="#EFEBE7"/>
            <text x="300" y="385" fill="#A44C3A" font-family="Georgia, 'Times New Roman', serif"
                  font-size="52" font-style="italic" text-anchor="middle">Luzi Trame</text>
            <text x="300" y="440" fill="#7A6963" font-family="Arial, sans-serif"
                  font-size="19" letter-spacing="5" text-anchor="middle">FOTO EM BREVE</text>
        </svg>`;
    const PLACEHOLDER_IMG = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(PLACEHOLDER_SVG)}`;

    function applyImageFallback(scope) {
        scope.querySelectorAll("img[data-fallback]").forEach((img) => {
            img.addEventListener(
                "error",
                () => {
                    img.src = PLACEHOLDER_IMG;
                    img.removeAttribute("data-fallback");
                },
                { once: true }
            );
        });
    }

    function buildWhatsAppLink(productName, price) {
        const message = encodeURIComponent(
            `Olá! Gostaria de encomendar a ${productName} no valor de ${formatPrice(price)}.`
        );
        return `https://wa.me/${CONFIG.whatsappNumber}?text=${message}`;
    }

    /* ---------------------------------------------------------------------
       Hero (carrossel data-driven a partir de heroSlides)
       --------------------------------------------------------------------- */

    const hero = document.getElementById("hero");

    function renderHero() {
        const slidesHTML = heroSlides
            .map((slide, index) => {
                const src = escapeHTML(resolveImage(slide.img, "hero"));
                const isFirst = index === 0;
                return `
                    <div class="hero-slide">
                        <img src="${src}" alt="${escapeHTML(slide.title)} — ${escapeHTML(slide.subtitle)}"
                             class="hero-bg" data-fallback
                             ${isFirst ? 'fetchpriority="high"' : 'loading="lazy"'}>
                        <div class="hero-overlay"></div>
                        <div class="hero-content">
                            ${isFirst
                                ? `<h1>${escapeHTML(slide.title)}</h1>`
                                : `<p class="hero-title" role="heading" aria-level="2">${escapeHTML(slide.title)}</p>`}
                            <p>${escapeHTML(slide.subtitle)}</p>
                        </div>
                    </div>`;
            })
            .join("");

        const indicatorsHTML = heroSlides
            .map(
                (slide, index) => `
                    <button type="button" class="indicator"
                            data-slide="${index}" aria-label="Ir para o slide ${index + 1}: ${escapeHTML(slide.title)}"></button>`
            )
            .join("");

        hero.insertAdjacentHTML(
            "afterbegin",
            `${slidesHTML}<div class="hero-indicators">${indicatorsHTML}</div>`
        );
        applyImageFallback(hero);

        // Ativa o 1º slide somente após um reflow forçado: assim o navegador
        // registra o estado inicial (opacity 0, scale 1.05) e as transições de
        // entrada — fade + Ken Burns — rodam também no carregamento da página.
        // (Inserir o slide já com .active pula essas animações.)
        const firstSlide = hero.querySelector(".hero-slide");
        firstSlide.getBoundingClientRect();
        firstSlide.classList.add("active");
        hero.querySelector(".indicator").classList.add("active");
    }

    function initCarousel() {
        const slides = hero.querySelectorAll(".hero-slide");
        const indicators = hero.querySelectorAll(".indicator");
        if (slides.length <= 1) return;

        const INTERVAL_MS = 6000;
        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let currentSlide = 0;
        let slideInterval = null;

        function goToSlide(index) {
            slides[currentSlide].classList.remove("active");
            indicators[currentSlide].classList.remove("active");
            currentSlide = index;
            slides[currentSlide].classList.add("active");
            indicators[currentSlide].classList.add("active");
        }

        function nextSlide() {
            goToSlide((currentSlide + 1) % slides.length);
        }

        function startSlideShow() {
            stopSlideShow();
            if (prefersReducedMotion) return; // respeita a preferência do usuário
            slideInterval = setInterval(nextSlide, INTERVAL_MS);
        }

        function stopSlideShow() {
            if (slideInterval) {
                clearInterval(slideInterval);
                slideInterval = null;
            }
        }

        indicators.forEach((indicator, index) => {
            indicator.addEventListener("click", () => {
                goToSlide(index);
                startSlideShow(); // reinicia a contagem ao interagir
            });
        });

        // Pausa quando o mouse está sobre o hero e quando a aba fica oculta.
        hero.addEventListener("mouseenter", stopSlideShow);
        hero.addEventListener("mouseleave", startSlideShow);
        document.addEventListener("visibilitychange", () => {
            document.hidden ? stopSlideShow() : startSlideShow();
        });

        startSlideShow();
    }

    /* ---------------------------------------------------------------------
       Catálogo de produtos
       --------------------------------------------------------------------- */

    function renderProductCard(product, categorySlug) {
        const name = escapeHTML(product.name);
        const src = escapeHTML(resolveImage(product.img, categorySlug));
        const waLink = escapeHTML(buildWhatsAppLink(product.name, product.price));

        let detailsHTML = "";
        if (Array.isArray(product.details) && product.details.length > 0) {
            const items = product.details.map((item) => `<li>${escapeHTML(item)}</li>`).join("");
            detailsHTML = `
                <details class="product-details">
                    <summary class="details-summary">Ver Detalhes</summary>
                    <div class="details-content"><ul>${items}</ul></div>
                </details>`;
        }

        return `
            <div class="product-card">
                <div class="product-image-wrapper">
                    <img src="${src}" alt="${name} — ${escapeHTML(CONFIG.brandName)}"
                         class="product-image" loading="lazy" data-fallback>
                </div>
                <div class="product-info">
                    <div class="product-header">
                        <h3 class="product-name">${name}</h3>
                        <span class="product-price">${escapeHTML(formatPrice(product.price))}</span>
                    </div>
                    <p class="product-desc">${escapeHTML(product.desc)}</p>
                    ${detailsHTML}
                    <a href="${waLink}" target="_blank" rel="noopener noreferrer"
                       class="btn-whatsapp" aria-label="Encomendar ${name} pelo WhatsApp">
                        Encomendar
                    </a>
                </div>
            </div>`;
    }

    function renderCatalog() {
        const container = document.getElementById("catalog-container");
        const fragment = document.createDocumentFragment();

        catalogData.forEach((section) => {
            const sectionEl = document.createElement("section");
            sectionEl.className = "category-section";
            sectionEl.innerHTML = `
                <h2 class="category-title">${escapeHTML(section.category)}</h2>
                <div class="product-grid">
                    ${section.products.map((p) => renderProductCard(p, section.slug)).join("")}
                </div>`;
            fragment.appendChild(sectionEl);
        });

        container.appendChild(fragment);
        applyImageFallback(container);
    }

    /* ---------------------------------------------------------------------
       SEO — dados estruturados (JSON-LD) gerados a partir do catálogo
       --------------------------------------------------------------------- */

    function injectStructuredData() {
        const products = catalogData.flatMap((section) =>
            section.products.map((product) => ({
                "@type": "Product",
                name: product.name,
                description: product.desc,
                image: resolveImage(product.img, section.slug),
                category: section.category,
                brand: { "@type": "Brand", name: CONFIG.brandName },
                offers: {
                    "@type": "Offer",
                    price: typeof product.price === "number" ? product.price.toFixed(2) : product.price,
                    priceCurrency: "BRL",
                    availability: "https://schema.org/MadeToOrder",
                },
            }))
        );

        const script = document.createElement("script");
        script.type = "application/ld+json";
        script.textContent = JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: `${CONFIG.brandName} — ${CONFIG.collectionName}`,
            itemListElement: products.map((item, index) => ({
                "@type": "ListItem",
                position: index + 1,
                item,
            })),
        });
        document.head.appendChild(script);
    }

    /* ---------------------------------------------------------------------
       Navbar e footer
       --------------------------------------------------------------------- */

    function initNavbar() {
        const navbar = document.getElementById("navbar");
        window.addEventListener(
            "scroll",
            () => navbar.classList.toggle("scrolled", window.scrollY > 80),
            { passive: true }
        );
    }

    function renderFooter() {
        const footer = document.getElementById("footer");
        const waLink = escapeHTML(
            `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent("Olá! Vim pelo catálogo online.")}`
        );
        footer.innerHTML = `
            <p class="footer-brand">${escapeHTML(CONFIG.brandName)}</p>
            <p class="footer-tagline">${escapeHTML(CONFIG.tagline)}</p>
            <a href="${waLink}" target="_blank" rel="noopener noreferrer" class="footer-contact">
                Fale conosco no WhatsApp
            </a>
            <p class="footer-copy">&copy; ${new Date().getFullYear()} ${escapeHTML(CONFIG.brandName)}. Todos os direitos reservados.</p>`;
    }

    /* ---------------------------------------------------------------------
       Inicialização
       --------------------------------------------------------------------- */

    renderHero();
    initCarousel();
    renderCatalog();
    renderFooter();
    initNavbar();
    injectStructuredData();
})();
