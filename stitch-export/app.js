// E-commerce Mock Functionality

document.addEventListener('DOMContentLoaded', () => {
    initCart();
    initFiltering();
    initAddButtons();
    initRemoveButtons();
    initThemeToggle();
});

// --- CART LOGIC ---
function initCart() {
    // Svuota il carrello all'avvio come richiesto
    localStorage.setItem('cartCount', '0');
    let cartCount = 0;
    updateCartBadges(cartCount);
}

function addToCart() {
    let cartCount = parseInt(localStorage.getItem('cartCount') || '0');
    cartCount += 1;
    localStorage.setItem('cartCount', cartCount);
    updateCartBadges(cartCount);

    // Optional visual feedback
    alert('Articolo aggiunto al carrello!');
}

function updateCartBadges(count) {
    const icons = Array.from(document.querySelectorAll('span.material-symbols-outlined')).filter(el =>
        el.textContent.includes('shopping_bag') || el.textContent.includes('shopping_cart') || el.textContent.includes('local_mall')
    );
    // Visual badge logic could be added here
}

function initAddButtons() {
    document.body.addEventListener('click', (e) => {
        let target = e.target;
        while (target && target !== document.body) {
            if ((target.tagName === 'BUTTON' || target.tagName === 'A') && (target.textContent.includes('Add to Cart') || target.textContent.includes('Acquista'))) {
                e.preventDefault();
                addToCart();
                return;
            }
            target = target.parentElement;
        }
    });
}

function initRemoveButtons() {
    document.body.addEventListener('click', (e) => {
        if (e.target && e.target.classList.contains('remove-from-cart-btn')) {
            e.preventDefault();
            // Remove the product row visually
            let parent = e.target.parentElement;
            while (parent && parent.className && !parent.className.includes('flex')) {
                parent = parent.parentElement;
                if (parent === document.body) break;
            }

            if (parent) {
                parent.style.transition = 'opacity 0.3s ease';
                parent.style.opacity = '0';
                setTimeout(() => parent.remove(), 300);
                alert("Articolo rimosso dal carrello.");
            }
        }
    });
}

// --- FILTERING LOGIC ---
function initFiltering() {
    if (!window.location.pathname.includes('products.html')) return;

    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');

    if (!category) return;

    console.log(`Filtering by category: ${category}`);

    // Trova tutti i bottoni 'Add to Cart' per identificare in modo robusto le card dei prodotti
    const addButtons = Array.from(document.querySelectorAll('*')).filter(el =>
        (el.tagName === 'BUTTON' || el.tagName === 'A') && el.textContent.includes('Add to Cart')
    );

    // Risali l'albero per trovare il contenitore della product card
    const productCards = addButtons.map(btn => {
        let parent = btn.parentElement;
        for (let i = 0; i < 4; i++) { // Salta su di qualche livello
            if (parent && parent.parentElement && parent.parentElement.tagName !== 'MAIN') {
                parent = parent.parentElement;
            }
        }
        return parent;
    });

    if (productCards.length > 0) {
        // Rimuovi duplicati
        const uniqueCards = [...new Set(productCards.filter(Boolean))];

        uniqueCards.forEach((card, index) => {
            // Mock categories since we don't have real data-attributes
            let cardCat = 'tech';
            if (index % 3 === 1) cardCat = 'sport';
            if (index % 3 === 2) cardCat = 'lifestyle';

            if (category.toLowerCase() !== cardCat) {
                card.style.display = 'none';
            } else {
                card.style.display = 'block';
            }
        });
    }
}

// --- THEME LOGIC ---
function initThemeToggle() {
    const themeToggleBtn = document.getElementById('theme-toggle');
    if (!themeToggleBtn) {
        document.querySelectorAll('#theme-toggle').forEach(btn => {
            btn.addEventListener('click', toggleTheme);
        });
    } else {
        themeToggleBtn.addEventListener('click', toggleTheme);
    }

    function toggleTheme() {
        if (document.documentElement.classList.contains('light-mode')) {
            document.documentElement.classList.remove('light-mode');
            localStorage.setItem('theme', 'dark');
            updateIcons('light_mode');
        } else {
            document.documentElement.classList.add('light-mode');
            localStorage.setItem('theme', 'light');
            updateIcons('dark_mode');
        }
    }

    function updateIcons(iconName) {
        document.querySelectorAll('.theme-icon').forEach(icon => {
            icon.textContent = iconName;
        });
    }

    // Initialize state
    if (localStorage.theme === 'light') {
        document.documentElement.classList.add('light-mode');
        updateIcons('dark_mode');
    }

    // Inject Light Mode Styles Dynamically
    if (!document.getElementById('light-mode-styles')) {
        const style = document.createElement('style');
        style.id = 'light-mode-styles';
        style.textContent = `
            html.light-mode {
                --background: #ffffff !important;
                --surface: #f3f4f6 !important;
                --background-dark: #ffffff !important;
                --surface-dark: #f3f4f6 !important;
                --border-dark: #e5e7eb !important;
                --neutral-gold: #fdfaf3 !important;
                --border-gold: #e5e7eb !important;
            }
            html.light-mode body {
                background-color: #ffffff !important;
                color: #111827 !important;
            }
            html.light-mode .text-white { color: #111827 !important; }
            html.light-mode .text-slate-100 { color: #1f2937 !important; }
            html.light-mode .text-slate-200 { color: #374151 !important; }
            html.light-mode .text-slate-300 { color: #4b5563 !important; }
            html.light-mode .text-slate-400 { color: #4b5563 !important; }
            html.light-mode .bg-\\[\\#0A0A0A\\] { background-color: #ffffff !important; }
            html.light-mode .bg-background { background-color: #ffffff !important; }
            html.light-mode .bg-background-dark { background-color: #ffffff !important; }
            html.light-mode .bg-background-light { background-color: #f3f4f6 !important; }
            html.light-mode .bg-surface { background-color: #f8fafc !important; }
            html.light-mode .bg-surface-dark { background-color: #f8fafc !important; }
            html.light-mode .bg-neutral-gold { background-color: #fff9ea !important; }
            html.light-mode .border-white\\/5 { border-color: rgba(0,0,0,0.05) !important; }
            html.light-mode .border-white\\/10 { border-color: rgba(0,0,0,0.1) !important; }
            html.light-mode .border-white\\/20 { border-color: rgba(0,0,0,0.2) !important; }
            html.light-mode .border-border-dark { border-color: rgba(0,0,0,0.1) !important; }
            html.light-mode .border-border-gold { border-color: rgba(212,175,55,0.2) !important; }
            html.light-mode .glass { background: rgba(255, 255, 255, 0.8) !important; border-color: rgba(0,0,0,0.1) !important; }
            html.light-mode .glass-nav { background: rgba(255, 255, 255, 0.9) !important; }
            html.light-mode .product-card-glass { background: rgba(0, 0, 0, 0.03) !important; border-color: rgba(0,0,0,0.05) !important; }
            html.light-mode .input-dark { background: rgba(0,0,0,0.05) !important; border-color: rgba(0,0,0,0.1) !important; color: #000 !important; }
            html.light-mode .bg-primary\\/5 { background-color: rgba(242, 185, 13, 0.1) !important; }
        `;
        document.head.appendChild(style);
    }
}
