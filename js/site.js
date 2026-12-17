/*
 * Logica delle pagine Prodotti e Privacy: lingua, tema, schede prodotto
 * e invio del modulo di richiesta.
 *
 * INVIO DEL MODULO
 * Le richieste partono tramite Web3Forms (https://web3forms.com), gratuito,
 * che le inoltra alla casella email registrata. Per attivarlo:
 *   1. su web3forms.com inserisci info.twizometer@gmail.com e ricevi
 *      l'Access Key via email;
 *   2. incollala qui sotto in WEB3FORMS_ACCESS_KEY.
 * La chiave è pensata per stare nella pagina: permette solo di mandare
 * messaggi a quella casella. Finché è vuota, il pulsante apre il
 * programma di posta dell'utente con il messaggio già compilato.
 */

const WEB3FORMS_ACCESS_KEY = "";
const CONTACT_EMAIL = "info.twizometer@gmail.com";
const LANGS = ["it", "en", "de", "fr"];


/* ---------- Preferenze salvate (se il browser le permette) ---------- */

function readPref(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
}

function writePref(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* niente */ }
}

function initialLanguage() {
    const fromUrl = new URLSearchParams(location.search).get("lang");
    if (LANGS.includes(fromUrl)) return fromUrl;
    const saved = readPref("tom-site-language") || readPref("tom-language");
    if (LANGS.includes(saved)) return saved;
    const browser = (navigator.language || "en").slice(0, 2).toLowerCase();
    return LANGS.includes(browser) ? browser : "en";
}


/* ---------- Tema ---------- */

function applyTheme(theme, t) {
    document.documentElement.setAttribute("data-theme", theme);
    const button = document.getElementById("theme-toggle");
    if (button) button.textContent = theme === "dark" ? t.theme_light : t.theme_dark;
}


/* ---------- Lingua ---------- */

let currentLang = initialLanguage();

function applyLanguage(lang) {
    currentLang = lang;
    writePref("tom-site-language", lang);
    const t = window.SITE_TEXT[lang];
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
        el.textContent = t[el.dataset.i18n];
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
        el.innerHTML = t[el.dataset.i18nHtml];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
        el.placeholder = t[el.dataset.i18nPlaceholder];
    });

    // Testi lunghi (privacy): una sezione per lingua, si mostra la giusta.
    document.querySelectorAll("[data-lang-block]").forEach((el) => {
        el.hidden = el.dataset.langBlock !== lang;
    });

    // Il manuale esiste in EN/DE/FR: in italiano si apre quello inglese.
    document.querySelectorAll("a[data-manual-link]").forEach((a) => {
        a.href = "index.html";
    });

    applyTheme(document.documentElement.getAttribute("data-theme") || "light", t);
    renderProducts(t);
    fillProductSelect(t);

    const select = document.getElementById("language-select");
    if (select) select.value = lang;
}


/* ---------- Schede prodotto ---------- */

function escapeHtml(text) {
    return String(text).replace(/[&<>"']/g, (c) => (
        { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
    ));
}

function renderProducts(t) {
    const grid = document.getElementById("product-grid");
    if (!grid) return;
    grid.innerHTML = window.PRODUCTS.map((p) => {
        const d = p[currentLang] || p.en;
        return `
        <article class="product" id="product-${p.id}">
            <img src="${p.image}" alt="${escapeHtml(d.name)}" loading="lazy">
            <div class="product-body">
                <span class="product-tag">${escapeHtml(d.tag)}</span>
                <h3>${escapeHtml(d.name)}</h3>
                <p>${escapeHtml(d.text)}</p>
                <ul>${d.points.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}</ul>
                <button class="btn btn-primary" type="button" data-ask="${p.id}">
                    ${escapeHtml(t.ask_button)}
                </button>
            </div>
        </article>`;
    }).join("");

    grid.querySelectorAll("[data-ask]").forEach((button) => {
        button.addEventListener("click", () => {
            const select = document.getElementById("f-product");
            if (select) select.value = button.dataset.ask;
            document.getElementById("request").scrollIntoView({ behavior: "smooth" });
            setTimeout(() => document.getElementById("f-name")?.focus({ preventScroll: true }), 400);
        });
    });
}

function fillProductSelect(t) {
    const select = document.getElementById("f-product");
    if (!select) return;
    const previous = select.value;
    select.innerHTML = window.PRODUCTS.map((p) => {
        const d = p[currentLang] || p.en;
        return `<option value="${p.id}">${escapeHtml(d.name)}</option>`;
    }).join("") + `<option value="other">${escapeHtml(t.f_product_other)}</option>`;
    if (previous) select.value = previous;
}

function productName(id) {
    const p = window.PRODUCTS.find((x) => x.id === id);
    return p ? p.en.name : "Other / general question";
}


/* ---------- Modulo di richiesta ---------- */

function setStatus(kind, text) {
    const status = document.getElementById("form-status");
    status.className = `form-status ${kind}`;
    status.textContent = text;
}

async function submitRequest(event) {
    event.preventDefault();
    const form = event.target;
    const t = window.SITE_TEXT[currentLang];
    if (!form.reportValidity()) return;
    const f = form.elements;                         // non form.name: è il nome del form
    if (f.namedItem("botcheck").checked) return;     // campo trappola per i bot

    const data = {
        name: f.namedItem("name").value.trim(),
        email: f.namedItem("email").value.trim(),
        country: f.namedItem("country").value.trim(),
        product: productName(f.namedItem("product").value),
        message: f.namedItem("message").value.trim(),
        language: currentLang
    };

    if (!WEB3FORMS_ACCESS_KEY) {
        const body = `Name: ${data.name}\nEmail: ${data.email}\nCountry: ${data.country}\n` +
                     `Product: ${data.product}\nLanguage: ${data.language}\n\n${data.message}`;
        location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`${t.mail_subject}: ${data.product}`)}` +
                        `&body=${encodeURIComponent(body)}`;
        setStatus("ok", t.f_mailto);
        return;
    }

    const button = form.querySelector("button[type=submit]");
    button.disabled = true;
    button.textContent = t.f_sending;
    setStatus("", "");

    try {
        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({
                access_key: WEB3FORMS_ACCESS_KEY,
                subject: `ToM+ — ${data.product} — ${data.name}`,
                from_name: "twizometer.fabiojava.it",
                ...data
            })
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok || result.success === false) throw new Error(result.message || response.status);
        form.reset();
        setStatus("ok", t.f_ok);
    } catch (error) {
        console.error(error);
        setStatus("error", t.f_error);
    } finally {
        button.disabled = false;
        button.textContent = t.f_send;
    }
}


/* ---------- Avvio ---------- */

document.addEventListener("DOMContentLoaded", () => {
    const savedTheme = readPref("tom-theme") ||
        (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", savedTheme);

    applyLanguage(currentLang);

    document.getElementById("language-select")?.addEventListener("change", (e) => {
        applyLanguage(e.target.value);
    });

    document.getElementById("theme-toggle")?.addEventListener("click", () => {
        const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        writePref("tom-theme", next);
        applyTheme(next, window.SITE_TEXT[currentLang]);
    });

    document.getElementById("request-form")?.addEventListener("submit", submitRequest);

    const year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();
});
