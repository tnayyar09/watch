// ===================================================================
// PRODUCTS PAGE JAVASCRIPT - FINAL VERSION WITH PAGINATION
// ===================================================================

// Sample products data (aapke data ke saath)
const allProducts = [
    { id: 1, name: "Rolex Submariner Date", brand: "Rolex", price: 850000, image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=500&h=500&fit=crop", sku: "ROL-SUB-001", type: "Analog", movement: "Automatic" },
    { id: 2, name: "Omega Seamaster Professional", brand: "Omega", price: 425000, image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&h=500&fit=crop", sku: "OMG-SEA-002", type: "Analog", movement: "Automatic" },
    { id: 3, name: "Tag Heuer Carrera Calibre", brand: "Tag Heuer", price: 325000, image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=500&h=500&fit=crop", sku: "TAG-CAR-003", type: "Chronograph", movement: "Automatic" },
    { id: 4, name: "Seiko Presage Automatic", brand: "Seiko", price: 45000, image: "https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?w=500&h=500&fit=crop", sku: "SEI-PRE-004", type: "Analog", movement: "Automatic" },
    { id: 5, name: "Casio G-Shock GA-2100", brand: "Casio", price: 12000, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop", sku: "CAS-GSH-005", type: "Digital", movement: "Quartz" },
    { id: 6, name: "Citizen Eco-Drive", brand: "Citizen", price: 28000, image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=500&h=500&fit=crop", sku: "CIT-ECO-006", type: "Analog", movement: "Quartz" },
    { id: 7, name: "Rolex Datejust 41", brand: "Rolex", price: 950000, image: "https://images.unsplash.com/photo-1587836374228-4c91b8b7e1b3?w=500&h=500&fit=crop", sku: "ROL-DAT-007", type: "Analog", movement: "Automatic" },
    { id: 8, name: "Omega Speedmaster", brand: "Omega", price: 550000, image: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=500&h=500&fit=crop", sku: "OMG-SPE-008", type: "Chronograph", movement: "Manual" },
    { id: 9, name: "Tag Heuer Monaco", brand: "Tag Heuer", price: 425000, image: "https://images.unsplash.com/photo-1611850134867-892f4e88b8c9?w=500&h=500&fit=crop", sku: "TAG-MON-009", type: "Chronograph", movement: "Automatic" },
    { id: 10, name: "Seiko 5 Sports", brand: "Seiko", price: 18000, image: "https://images.unsplash.com/photo-1533139502658-0198f920d8e8?w=500&h=500&fit=crop", sku: "SEI-5SP-010", type: "Analog", movement: "Automatic" },
    { id: 11, name: "Casio Edifice Chronograph", brand: "Casio", price: 35000, image: "https://images.unsplash.com/photo-1606390138374-11c1d7c1e1dd?w=500&h=500&fit=crop", sku: "CAS-EDI-011", type: "Chronograph", movement: "Quartz" },
    { id: 12, name: "Citizen Promaster Diver", brand: "Citizen", price: 42000, image: "https://images.unsplash.com/photo-1560343787-b90cb534cebc?w=500&h=500&fit=crop", sku: "CIT-PRO-012", type: "Analog", movement: "Quartz" },
    // Adding more products for pagination test
    { id: 13, name: "Tissot Le Locle", brand: "Tissot", price: 60000, image: "https://images.unsplash.com/photo-1609581844031-645213f0835f?w=500&h=500&fit=crop", sku: "TIS-LCL-013", type: "Analog", movement: "Automatic" },
    { id: 14, name: "G-Shock Mudmaster", brand: "Casio", price: 25000, image: "https://images.unsplash.com/photo-1594576722539-a71954f2471a?w=500&h=500&fit=crop", sku: "CAS-MUD-014", type: "Digital", movement: "Quartz" },
    { id: 15, name: "Seiko Prospex", brand: "Seiko", price: 75000, image: "https://images.unsplash.com/photo-1612817158856-7c6a9a1f7b0f?w=500&h=500&fit=crop", sku: "SEI-PRO-015", type: "Analog", movement: "Automatic" },
];

// State Variables
let filteredProducts = [...allProducts];
let currentPage = 1;
const productsPerPage = 8; // Change this to show more/less products per page

// ================================
// DISPLAY PRODUCTS ON CURRENT PAGE
// ================================
function renderCurrentPage() {
    const productsGrid = document.getElementById('productsGrid');
    const noResults = document.getElementById('noResults');
    const resultsCount = document.getElementById('resultsCount');

    if (!productsGrid || !noResults || !resultsCount) {
        console.error("Required elements not found in the DOM.");
        return;
    }

    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = '';
        noResults.style.display = 'block';
        resultsCount.textContent = 'No watches found';
        setupPagination(); // Clear pagination
        return;
    }

    noResults.style.display = 'none';

    const startIndex = (currentPage - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    const paginatedProducts = filteredProducts.slice(startIndex, endIndex);

    resultsCount.textContent = `Showing ${startIndex + 1}-${Math.min(endIndex, filteredProducts.length)} of ${filteredProducts.length} watches`;

    productsGrid.innerHTML = paginatedProducts.map((product, index) => `
        <div class="product-card" data-aos="fade-up" data-aos-delay="${index * 50}">
            <div class="product-image">
                <img src="${product.image || 'https://via.placeholder.com/500'}" alt="${product.name}" loading="lazy">
                <div class="product-overlay">
                    <a href="product-detail.html?id=${product.id}" class="btn btn-primary btn-sm">
                        View Details
                    </a>
                </div>
            </div>
            <div class="product-info">
                <p class="product-brand">${product.brand}</p>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">₹${product.price.toLocaleString('en-IN')}</p>
                <button onclick="buyViaWhatsApp('${product.name}', '${product.sku}', ${product.price})" class="btn btn-whatsapp">
                    <i class="fab fa-whatsapp"></i> Buy
                </button>
            </div>
        </div>
    `).join('');
    
    // Re-initialize AOS for newly added elements
    if (window.AOS) {
        AOS.refresh();
    }
}

// ================================
// SETUP PAGINATION UI
// ================================
function setupPagination() {
    const paginationContainer = document.getElementById('paginationContainer');
    if (!paginationContainer) return;

    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
    paginationContainer.innerHTML = '';

    if (totalPages <= 1) return; // No pagination needed

    let paginationHTML = '<ul>';
    paginationHTML += `<li class="${currentPage === 1 ? 'disabled' : ''}"><a href="#" data-page="${currentPage - 1}"><i class="fas fa-chevron-left"></i></a></li>`;
    for (let i = 1; i <= totalPages; i++) {
        paginationHTML += `<li class="${currentPage === i ? 'active' : ''}"><a href="#" data-page="${i}">${i}</a></li>`;
    }
    paginationHTML += `<li class="${currentPage === totalPages ? 'disabled' : ''}"><a href="#" data-page="${currentPage + 1}"><i class="fas fa-chevron-right"></i></a></li>`;
    paginationHTML += '</ul>';
    paginationContainer.innerHTML = paginationHTML;

    document.querySelectorAll('.pagination-container a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = parseInt(e.currentTarget.dataset.page);
            if (page > 0 && page <= totalPages && page !== currentPage) {
                currentPage = page;
                renderCurrentPage();
                setupPagination();
                document.querySelector('.products-section').scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// ================================
// MASTER FUNCTION TO APPLY ALL CHANGES
// ================================
function applyAllChanges() {
    // 1. Filtering
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const selectedBrands = Array.from(document.querySelectorAll('.brand-filter:checked')).map(cb => cb.value);
    const selectedPrices = Array.from(document.querySelectorAll('.price-filter:checked')).map(cb => cb.value);
    const selectedTypes = Array.from(document.querySelectorAll('.type-filter:checked')).map(cb => cb.value);
    const selectedMovements = Array.from(document.querySelectorAll('.movement-filter:checked')).map(cb => cb.value);
    
    let tempProducts = allProducts.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm) || product.brand.toLowerCase().includes(searchTerm);
        const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(product.brand);
        const matchesPrice = selectedPrices.length === 0 || selectedPrices.some(range => {
            const [min, max] = range.split('-').map(Number);
            return product.price >= min && product.price <= max;
        });
        const matchesType = selectedTypes.length === 0 || selectedTypes.includes(product.type);
        const matchesMovement = selectedMovements.length === 0 || selectedMovements.includes(product.movement);
        return matchesSearch && matchesBrand && matchesPrice && matchesType && matchesMovement;
    });

    // 2. Sorting
    const sortValue = document.getElementById('sortSelect').value;
    switch(sortValue) {
        case 'price-low': tempProducts.sort((a, b) => a.price - b.price); break;
        case 'price-high': tempProducts.sort((a, b) => b.price - a.price); break;
        case 'name': tempProducts.sort((a, b) => a.name.localeCompare(b.name)); break;
        default: tempProducts.sort((a, b) => a.id - b.id); break;
    }

    filteredProducts = tempProducts;

    // 3. Reset to page 1 and re-render
    currentPage = 1;
    renderCurrentPage();
    setupPagination();
}

// ================================
// EVENT LISTENERS
// ================================
document.addEventListener('DOMContentLoaded', () => {
    // Initial Render
    applyAllChanges();
    
    // Attach listeners
    document.getElementById('searchInput')?.addEventListener('input', applyAllChanges);
    document.querySelectorAll('.brand-filter, .price-filter, .type-filter, .movement-filter').forEach(cb => {
        cb.addEventListener('change', applyAllChanges);
    });
    document.getElementById('sortSelect')?.addEventListener('change', applyAllChanges);
    document.getElementById('clearFilters')?.addEventListener('click', () => {
        document.getElementById('searchInput').value = '';
        document.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
        applyAllChanges();
    });

    // Sidebar and other UI listeners
    const toggleFiltersBtn = document.getElementById('toggleFilters');
    const filtersSidebar = document.getElementById('filtersSidebar');
    const closeFiltersBtn = document.getElementById('closeFilters');
    
    if (toggleFiltersBtn) {
        toggleFiltersBtn.addEventListener('click', () => {
            filtersSidebar.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }
    if (closeFiltersBtn) {
        closeFiltersBtn.addEventListener('click', () => {
            filtersSidebar.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    }

    // View Toggle
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const view = e.currentTarget.dataset.view;
            const productsGrid = document.getElementById('productsGrid');
            document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
            e.currentTarget.classList.add('active');
            if (view === 'list') {
                productsGrid.classList.add('list-view'); // Add a class to handle list view styles
            } else {
                productsGrid.classList.remove('list-view');
            }
        });
    });
});

// Utility function (if not in main.js)
function getUrlParameter(name) {
    name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');
    var regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
    var results = regex.exec(location.search);
    return results === null ? '' : decodeURIComponent(results[1].replace(/\+/g, ' '));
}