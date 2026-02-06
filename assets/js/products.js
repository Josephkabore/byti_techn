// Base de données des produits (temporaire)
const productsData = [
    {
        id: 1,
        name: "Sumung Galaxy Z FOLD2",
        category: "telephones",
        price: 180000,
        image: "../assets/images/fold2.jpeg",
        description: "Sumsung Fold 2 pliable 256 & 12go RAM"
    },
    {
        id: 2,
        name: "Ordinateurs",
        category: "ordinateurs",
        price: 700000,
        image: "../assets/images/pc.jpeg",
        description: "MacBook Pro américain 🇺🇸 2016 avec touche bar , core i5,13,2pouces , 512 go SSD,16 go de ram, écran retina 👁️. Empreinte digitale 🫆 intégrée."
    },
    {
        id: 3,
        name: "Panneau Solaire 150W",
        category: "solaire",
        price: 300000,
        image: "../assets/images/plaque.jpeg",
        description: "Panneau solaire monocristallin haute efficacité"
    },
    {
        id: 4,
        name: "Oppo FIND X6",
        category: "telephones",
        price: 180000,
        image: "../assets/images/oppo.jpeg",
        description: "Un smartphine super puissant a tres bon"
    },
    {
        id: 5,
        name: "Dell XPS 13",
        category: "ordinateurs",
        price: 450000,
        image: "../assets/images/dell.avif",
        description: "Ultrabook compact et puissant"
    },
    {
        id: 6,
        name: "Kit Solaire 2000W",
        category: "solaire",
        price: 80000,
        image: "../assets/images/pp.jpeg",
        description: "Kit complet pour installation domestique"
    },
     {
        id: 7,
        name: "LG",
        category: "telephones",
        price: 75000,
        image: "../assets/images/velvet.jpeg",
        description: "Un smartphine super puissant a tres bon"
    },
    {
        id: 8,
        name: "Kit Solaire 2000W",
        category: "solaire",
        price: 90000,
        image: "../assets/images/ventilo.jpeg",
        description: "Kit complet pour installation domestique"
    },
];

class ProductManager {
    constructor() {
        this.products = productsData;
        this.filteredProducts = this.products;
        this.init();
    }

    init() {
        this.displayProducts(this.products);
        this.setupFilters();
        this.setupSorting();
        this.setupPriceRange();
    }

    displayProducts(products) {
        const container = document.getElementById('products-container');
        
        if (products.length === 0) {
            container.innerHTML = '<div class="col-12"><p class="text-center">Aucun produit trouvé.</p></div>';
            return;
        }

        container.innerHTML = products.map(product => `
            <div class="col-md-6 col-lg-4">
                <div class="card product-card h-100">
                    <img src="${product.image}" class="card-img-top product-image" alt="${product.name}">
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title">${product.name}</h5>
                        <p class="card-text flex-grow-1">${product.description}</p>
                        <div class="mt-auto">
                            <div class="d-flex justify-content-between align-items-center">
                                <span class="h5 text-primary">${product.price} FCFA</span>
                                <button class="btn btn-primary add-to-cart-btn" 
                                        data-product-id="${product.id}"
                                        data-product-name="${product.name}"
                                        data-product-price="${product.price}"
                                        data-product-image="${product.image}">
                                    <i class="fas fa-cart-plus"></i> Ajouter
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');

        // Réattacher les événements pour les boutons "Ajouter au panier"
        this.attachCartEvents();
    }

    attachCartEvents() {
        document.querySelectorAll('.add-to-cart-btn').forEach(button => {
            button.addEventListener('click', function() {
                const productId = parseInt(this.dataset.productId);
                const productName = this.dataset.productName;
                const productPrice = this.dataset.productPrice;
                const productImage = this.dataset.productImage;
                
                addToCart(productId, productName, productPrice, productImage);
            });
        });
    }

    setupFilters() {
        const checkboxes = document.querySelectorAll('.form-check-input[type="checkbox"]');
        checkboxes.forEach(checkbox => {
            checkbox.addEventListener('change', () => this.filterProducts());
        });
    }

    setupSorting() {
        document.getElementById('sortSelect').addEventListener('change', (e) => {
            this.sortProducts(e.target.value);
        });
    }

    setupPriceRange() {
        const priceRange = document.getElementById('priceRange');
        const priceValue = document.getElementById('priceValue');
        
        priceRange.addEventListener('input', (e) => {
            priceValue.textContent = e.target.value + ' FCFA';
            this.filterProducts();
        });
    }

    filterProducts() {
        const selectedCategories = Array.from(document.querySelectorAll('.form-check-input[type="checkbox"]:checked'))
            .map(checkbox => checkbox.value);
        
        const maxPrice = document.getElementById('priceRange').value;

        this.filteredProducts = this.products.filter(product => {
            const categoryMatch = selectedCategories.length === 0 || selectedCategories.includes(product.category);
            const priceMatch = product.price <= maxPrice;
            return categoryMatch && priceMatch;
        });

        this.displayProducts(this.filteredProducts);
    }

    sortProducts(sortType) {
        let sortedProducts = [...this.filteredProducts];
        
        switch(sortType) {
            case 'name':
                sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'price-asc':
                sortedProducts.sort((a, b) => a.price - b.price);
                break;
            case 'price-desc':
                sortedProducts.sort((a, b) => b.price - a.price);
                break;
        }
        
        this.displayProducts(sortedProducts);
    }
}

// Initialiser le gestionnaire de produits
document.addEventListener('DOMContentLoaded', function() {
    new ProductManager();
});
