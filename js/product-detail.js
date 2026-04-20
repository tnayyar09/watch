// ================================
// PRODUCT DETAIL PAGE JAVASCRIPT
// ================================

// Sample product data (same as products.js)
const productDatabase = [
    {
        id: 1,
        name: "Rolex Submariner Date",
        brand: "Rolex",
        price: 850000,
        images: [
            "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&h=800&fit=crop",
            "https://images.unsplash.com/photo-1587836374228-4c91b8b7e1b3?w=800&h=800&fit=crop",
            "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=800&h=800&fit=crop",
            "https://images.unsplash.com/photo-1611850134867-892f4e88b8c9?w=800&h=800&fit=crop"
        ],
        sku: "ROL-SUB-001",
        description: "The Rolex Submariner Date is the ultimate dive watch, combining functionality with timeless elegance. Water-resistant to 300 meters, featuring a unidirectional rotating bezel and Chromalight display for optimal visibility in dark conditions.",
        specs: {
            "Case Material": "904L Stainless Steel",
            "Case Diameter": "41mm",
            "Movement": "Automatic (Cal. 3235)",
            "Power Reserve": "70 hours",
            "Water Resistance": "300 meters (1000 feet)",
            "Crystal": "Scratch-resistant Sapphire",
            "Bracelet": "Oyster, Stainless Steel",
            "Bezel": "Unidirectional Rotatable",
            "Functions": "Hours, Minutes, Seconds, Date"
        },
        features: [
            "Certified Chronometer",
            "Luminescent Hands & Markers",
            "Screw-down Crown",
            "Self-winding Movement",
            "5-Year Warranty"
        ],
        rating: 4.9,
        reviews: 127
    },
    {
        id: 2,
        name: "Omega Seamaster Professional",
        brand: "Omega",
        price: 425000,
        images: [
            "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=800&h=800&fit=crop",
            "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&h=800&fit=crop"
        ],
        sku: "OMG-SEA-002",
        description: "Professional diving watch featuring Omega's Co-Axial Master Chronometer movement. Built for extreme conditions with helium escape valve.",
        specs: {
            "Case Material": "Stainless Steel",
            "Case Diameter": "42mm",
            "Movement": "Co-Axial Master Chronometer",
            "Power Reserve": "60 hours",
            "Water Resistance": "300 meters",
            "Crystal": "Sapphire with AR coating",
            "Bracelet": "Stainless Steel",
            "Bezel": "Ceramic Unidirectional"
        },
        features: [
            "Master Chronometer Certified",
            "Helium Escape Valve",
            "Magnetic Resistance 15,000 gauss",
            "Luminous Hands"
        ],
        rating: 4.8,
        reviews: 98
    }
    // Add more products as needed
];

// ================================
// LOAD PRODUCT DETAILS
// ================================

function loadProductDetails() {
    const productId = parseInt(getUrlParameter('id'));
    const product = productDatabase.find(p => p.id === productId);
    
    if (!product) {
        document.getElementById('productDetail').innerHTML = `
            <div style="text-align: center; padding: 4rem;">
                <h2>Product Not Found</h2>
                <p>The product you're looking for doesn't exist.</p>
                <a href="products.html" class="btn btn-primary">Back to Products</a>
            </div>
        `;
        return;
    }
    
    // Update page title
    document.getElementById('pageTitle').textContent = `${product.name} - LuxeTime`;
    document.getElementById('breadcrumbProduct').textContent = product.name;
    
    // Build specifications HTML
    const specsHTML = Object.entries(product.specs || {}).map(([label, value]) => `
        <div class="spec-item">
            <span class="spec-label">${label}</span>
            <span class="spec-value">${value}</span>
        </div>
    `).join('');
    
    // Build features HTML
    const featuresHTML = (product.features || []).map(feature => `
        <div class="feature-item">
            <i class="fas fa-check-circle"></i>
            <span>${feature}</span>
        </div>
    `).join('');
    
    // Build gallery HTML
    const mainImage = product.images && product.images.length > 0 ? product.images[0] : product.image;
    const thumbnailsHTML = product.images && product.images.length > 1 ? `
        <div class="thumbnail-images">
            ${product.images.map((img, index) => `
                <div class="thumbnail ${index === 0 ? 'active' : ''}" onclick="changeMainImage('${img}', this)">
                    <img src="${img}" alt="${product.name}">
                </div>
            `).join('')}
        </div>
    ` : '';
    
    // Generate stars HTML
    const fullStars = Math.floor(product.rating || 5);
    const hasHalfStar = (product.rating || 5) % 1 !== 0;
    const starsHTML = Array(fullStars).fill('<i class="fas fa-star"></i>').join('') +
                     (hasHalfStar ? '<i class="fas fa-star-half-alt"></i>' : '');
    
    // Render product details
    document.getElementById('productDetail').innerHTML = `
        <div class="product-gallery" data-aos="fade-right">
            <div class="main-image" onclick="openImageModal('${mainImage}')">
                <img src="${mainImage}" alt="${product.name}" id="mainProductImage">
            </div>
            ${thumbnailsHTML}
        </div>
        
        <div class="product-info-detail" data-aos="fade-left">
            <p class="product-brand-detail">${product.brand}</p>
            <h1 class="product-name-detail">${product.name}</h1>
            
            <div class="product-rating">
                <div class="stars">${starsHTML}</div>
                <span class="rating-count">(${product.reviews || 0} reviews)</span>
            </div>
            
            <p class="product-price-detail">₹${product.price.toLocaleString('en-IN')}</p>
            <p class="product-sku">SKU: ${product.sku}</p>
            
            <p class="product-description-detail">${product.description}</p>
            
            <div class="product-specs">
                <h3>Specifications</h3>
                <div class="specs-grid">
                    ${specsHTML}
                </div>
            </div>
            
            <div class="product-actions">
                <button onclick="buyProductViaWhatsApp()" class="buy-whatsapp-btn">
                    <i class="fab fa-whatsapp"></i>
                    Buy via WhatsApp
                </button>
            </div>
            
            <div class="product-features">
                <h3>Key Features</h3>
                ${featuresHTML}
            </div>
        </div>
    `;
    
    // Load related products
    loadRelatedProducts(product.brand, product.id);
}

// ================================
// IMAGE GALLERY FUNCTIONS
// ================================

function changeMainImage(imageUrl, thumbnail) {
    const mainImage = document.getElementById('mainProductImage');
    mainImage.src = imageUrl;
    
    // Update active thumbnail
    document.querySelectorAll('.thumbnail').forEach(thumb => {
        thumb.classList.remove('active');
    });
    thumbnail.classList.add('active');
}

function openImageModal(imageUrl) {
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
    
    modal.style.display = 'block';
    modalImg.src = imageUrl;
    document.body.style.overflow = 'hidden';
}

// Close modal
document.querySelector('.close-modal')?.addEventListener('click', () => {
    document.getElementById('imageModal').style.display = 'none';
    document.body.style.overflow = 'auto';
});

// Close modal on outside click
document.getElementById('imageModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'imageModal') {
        document.getElementById('imageModal').style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// ================================
// WHATSAPP BUY FUNCTION
// ================================

function buyProductViaWhatsApp() {
    const productId = parseInt(getUrlParameter('id'));
    const product = productDatabase.find(p => p.id === productId);
    
    if (product) {
        buyViaWhatsApp(product.name, product.sku, product.price);
    }
}

// ================================
// RELATED PRODUCTS
// ================================

function loadRelatedProducts(brand, currentProductId) {
    const related = productDatabase
        .filter(p => p.brand === brand && p.id !== currentProductId)
        .slice(0, 4);
    
    if (related.length === 0) {
        document.querySelector('.related-products').style.display = 'none';
        return;
    }
    
    const relatedHTML = related.map(product => `
        <div class="product-card" data-aos="fade-up">
            <div class="product-image">
                <img src="${product.images ? product.images[0] : product.image}" alt="${product.name}" loading="lazy">
                <div class="product-overlay">
                    <a href="product-detail.html?id=${product.id}" class="btn btn-white btn-sm">
                        View Details
                    </a>
                </div>
            </div>
            <div class="product-info">
                <p class="product-brand">${product.brand}</p>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">₹${product.price.toLocaleString('en-IN')}</p>
                <button onclick="buyViaWhatsApp('${product.name}', '${product.sku}', ${product.price})" 
                        class="btn btn-whatsapp">
                    <i class="fab fa-whatsapp"></i> Buy via WhatsApp
                </button>
            </div>
        </div>
    `).join('');
    
    document.getElementById('relatedProducts').innerHTML = relatedHTML;
}

// ================================
// INITIALIZE
// ================================

document.addEventListener('DOMContentLoaded', () => {
    loadProductDetails();
});

// Make function globally available
window.changeMainImage = changeMainImage;
window.openImageModal = openImageModal;
window.buyProductViaWhatsApp = buyProductViaWhatsApp;