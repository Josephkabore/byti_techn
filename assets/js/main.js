// ================== PANIER - SYSTÈME UNIFIÉ ==================
const CART_KEY = "byti_panier";
console.log('[main.js] CART_KEY=', CART_KEY);

// Récupérer le panier
function getPanier() {
    try {
        const raw = localStorage.getItem(CART_KEY);
        console.log('[main.js] getPanier raw ->', raw);
        return raw ? JSON.parse(raw) : [];
    } catch (err) {
        console.error('[main.js] Erreur parse localStorage:', err);
        return [];
    }
}

// Sauvegarder le panier
function savePanier(panier) {
    try {
        localStorage.setItem(CART_KEY, JSON.stringify(panier));
        console.log('[main.js] savePanier ->', panier);
    } catch (err) {
        console.error('[main.js] Erreur save localStorage:', err);
    }
    updateCartCount();
}

// Ajouter un produit
function ajouterAuPanier(id, nom, prix) {
    console.log('[main.js] ajouterAuPanier called with', {id, nom, prix});

    // Normaliser id et prix pour éviter problèmes de type (ex: id "laba")
    const nid = String(id);
    let nprix = prix;
    if (typeof nprix === 'string') {
        // Autoriser les séparateurs de milliers comme "450.000" ou "1.700.000"
        nprix = nprix.replace(/\./g, '').replace(/,/g, '.');
    }
    nprix = parseFloat(nprix);
    if (isNaN(nprix)) nprix = 0;

    let panier = getPanier();
    let produit = panier.find(p => String(p.id) === nid);

    if (produit) {
        produit.quantite++;
        // Mettre à jour le prix si nécessaire
        produit.prix = nprix;
    } else {
        panier.push({
            id: nid,
            nom: nom,
            prix: nprix,
            quantite: 1
        });
    }

    savePanier(panier);
    console.log('[main.js] panier after add', panier);
    showNotification("Produit ajouté au panier 🛒", "success");
}

// Fonction universelle addToCart pour les boutons
function addToCart(productId, productName, productPrice, productImage) {
    ajouterAuPanier(productId, productName, productPrice);
}

// Afficher une notification
function showNotification(message, type = 'info') {
    // Créer la notification
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.zIndex = '9999';
    notification.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(notification);
    
    // Supprimer automatiquement après 3 secondes
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Augmenter quantité
function augmenter(id) {
    const nid = String(id);
    let panier = getPanier();
    panier.forEach(p => {
        if (String(p.id) === nid) p.quantite++;
    });
    savePanier(panier);
    afficherPanier();
}

// Diminuer quantité
function diminuer(id) {
    const nid = String(id);
    let panier = getPanier();
    panier = panier.map(p => {
        if (String(p.id) === nid) p.quantite--;
        return p;
    }).filter(p => p.quantite > 0);

    savePanier(panier);
    afficherPanier();
}

// Supprimer un produit
function supprimerProduit(id) {
    const nid = String(id);
    let panier = getPanier().filter(p => String(p.id) !== nid);
    savePanier(panier);
    afficherPanier();
}

// Vider complètement le panier
function viderPanier() {
    savePanier([]);
    afficherPanier();
    showNotification("Panier vidé", "success");
}

// Nombre total de produits
function updateCartCount() {
    let panier = getPanier();
    let total = panier.reduce((sum, p) => sum + p.quantite, 0);
    const badge = document.getElementById("cart-count");
    if (badge) badge.textContent = total;
}

// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', function() {
    // Mettre à jour le compteur au démarrage
    updateCartCount();
    
    // Gérer les boutons "Ajouter au panier"
    document.querySelectorAll('.add-to-cart-btn').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.dataset.productId);
            const productName = this.dataset.productName;
            const productPrice = this.dataset.productPrice;
            
            addToCart(productId, productName, productPrice);
        });
    });
});

// ================== PAGE PANIER ==================
function afficherPanier() {
    let panier = getPanier();
    console.log('[main.js] afficherPanier panier ->', panier);
    let zone = document.getElementById("panier");
    let totalPrix = 0;

    if (!zone) return;

    if (panier.length === 0) {
        zone.innerHTML = "<p class='text-muted'>Votre panier est vide</p>";
        const totalElement = document.getElementById("total-prix");
        if (totalElement) totalElement.textContent = "0 FCFA";
        return;
    }

    zone.innerHTML = "";

    panier.forEach(p => {
        const price = Number(p.prix) || 0;
        totalPrix += price * p.quantite;

        zone.innerHTML += `
            <div class="card mb-3">
                <div class="card-body d-flex justify-content-between align-items-center">
                    <div>
                        <h6>${p.nom}</h6>
                        <p>${price.toLocaleString()} FCFA</p>
                        <div>
                            <button class="btn btn-sm btn-secondary" onclick="diminuer(${JSON.stringify(p.id)})">−</button>
                            <span class="mx-2">${p.quantite}</span>
                            <button class="btn btn-sm btn-secondary" onclick="augmenter(${JSON.stringify(p.id)})">+</button>
                        </div>
                    </div>
                    <button class="btn btn-danger btn-sm" onclick="supprimerProduit(${JSON.stringify(p.id)})">
                        Supprimer
                    </button>
                </div>
            </div>
        `;
    });

    const totalElement = document.getElementById("total-prix");
    if (totalElement) totalElement.textContent = totalPrix + " FCFA";
}


