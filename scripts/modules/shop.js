// Shop Module - Handles shop page functionality
class ShopManager {
    constructor() {
        this.init();
    }

    init() {
        this.injectProducts();
        this.setupSortFilter();
        this.setupModalFunctionality();
    }

    injectProducts() {
        const grid = document.getElementById('products-grid');
        if (!grid) return;

        grid.innerHTML = products.map(product => this.createProductCard(product)).join('');
    }

    createProductCard(product) {
        return `
            <div class="product-card">
                <a href="product-${product.id}.html" class="product-link">
                    <img src="${product.image}" alt="${product.name}" class="product-img"/>
                    <h3 class="product-name">${product.name}</h3>
                    <p class="character-name">${product.character}</p>
                    <p class="price tooltip">${product.price}
                        <span class="tooltip-text">${product.price_desc}</span>
                    </p>
                </a>
                <a href="product-${product.id}.html" class="view-details-btn">View Details</a>
            </div>
        `;
    }

    setupSortFilter() {
        const sortSelect = document.getElementById('sort-select');
        const filterSelect = document.getElementById('filter-select');
        const moralitySelect = document.getElementById('morality-select');

        const updateDisplay = () => this.updateProductDisplay();

        if (sortSelect) sortSelect.addEventListener('change', updateDisplay);
        if (filterSelect) filterSelect.addEventListener('change', updateDisplay);
        if (moralitySelect) moralitySelect.addEventListener('change', updateDisplay);
    }

    updateProductDisplay() {
        const sortSelect = document.getElementById('sort-select');
        const filterSelect = document.getElementById('filter-select');
        const moralitySelect = document.getElementById('morality-select');

        if (!sortSelect || !filterSelect) return;

        let filteredProducts = [...products];

        // Apply category filter
        const filterValue = filterSelect.value;
        if (filterValue !== 'all') {
            filteredProducts = filteredProducts.filter(p => p.category === filterValue);
        }

        // Apply morality filter
        if (moralitySelect) {
            const moralityValue = moralitySelect.value;
            if (moralityValue !== 'all') {
                filteredProducts = filteredProducts.filter(p => p.moralityType === moralityValue);
            }
        }

        // Apply sort
        const sortValue = sortSelect.value;
        switch (sortValue) {
            case 'price-low':
                filteredProducts.sort((a, b) => parseFloat(a.price.replace('$', '')) - parseFloat(b.price.replace('$', '')));
                break;
            case 'price-high':
                filteredProducts.sort((a, b) => parseFloat(b.price.replace('$', '')) - parseFloat(a.price.replace('$', '')));
                break;
            case 'name':
                filteredProducts.sort((a, b) => a.character.localeCompare(b.character));
                break;
            default:
                // Keep original order
                break;
        }

        // Update display
        const grid = document.getElementById('products-grid');
        if (grid) {
            grid.innerHTML = filteredProducts.map(product => this.createProductCard(product)).join('');
        }
    }

    setupModalFunctionality() {
        // Compare modal
        const compareBtn = document.getElementById('compare-btn');
        if (compareBtn) {
            compareBtn.addEventListener('click', () => {
                this.openComparisonModal();
            });
        }
    }


    openComparisonModal() {
        const modal = document.createElement('div');
        modal.className = 'comparison-modal-overlay';
        modal.innerHTML = `
            <div class="comparison-modal">
                <button class="close-modal">&times;</button>
                <h2>Character Comparison</h2>
                <div class="comparison-grid">
                    <div class="comparison-item">
                        <h3>Atticus Finch</h3>
                        <p class="comparison-price">$64 - Modest but quality</p>
                        <p class="comparison-trait">Wisdom, integrity, moral courage</p>
                    </div>
                    <div class="comparison-item">
                        <h3>Bob Ewell</h3>
                        <p class="comparison-price">$7 - Very cheap and worn</p>
                        <p class="comparison-trait">Moral decay, prejudice, violence</p>
                    </div>
                    <div class="comparison-item">
                        <h3>Walter Cunningham</h3>
                        <p class="comparison-price">$15 - Low cost but maintained</p>
                        <p class="comparison-trait">Pride, dignity, work ethic</p>
                    </div>
                </div>
                <p class="comparison-note">
                    These price points and designs reflect the stark social contrasts in Maycomb society,
                    where character and morality often correlate with economic status and personal values.
                </p>
            </div>
        `;

        document.body.appendChild(modal);

        // Close modal functionality
        modal.addEventListener('click', (e) => {
            if (e.target === modal || e.target.classList.contains('close-modal')) {
                modal.remove();
            }
        });
    }
}
