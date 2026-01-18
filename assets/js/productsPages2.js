const products = [
    {
        title: "Alienware Aurora R15",
        price: 16.00,
        image: "../images/PC-Setup/Alienware Aurora R15.jpeg",
        description: "High-performance gaming PC with Intel i9 processor, NVIDIA RTX 4090 GPU, and customizable RGB lighting."
    },
    {
        title: "ASUS ROG Swift PG32UQX",
        price: 20.00,
        image: "../images/PC-Setup/ASUS ROG Swift PG32UQX.jpg",
        description: "32-inch 4K gaming monitor with 144Hz refresh rate and G-Sync support."
    },
    {
        title: "Corsair One i300",
        price: 80.00,
        image: "../images/PC-Setup/Corsair One i300.jpg",
        description: "Compact gaming PC with liquid cooling, Intel Core i9 CPU, and NVIDIA RTX 3080 GPU."
    },
    {
        title: "HP Omen 45L",
        price: 25.00,
        image: "../images/PC-Setup/HP Omen 45L.jpg",
        description: "Powerful desktop for gaming with Intel i9 processor, NVIDIA RTX 4090 graphics, and advanced cooling."
    },
    {
        title: "LG UltraGear 27GN950-B",
        price: 0.00,
        image: "../images/PC-Setup/LG UltraGear 27GN950-B.jpg",
        description: "27-inch 4K UHD monitor with 144Hz refresh rate, HDR, and fast response time."
    },
    {
        title: "MSI MEG Trident X",
        price: 1.00,
        image: "../images/PC-Setup/MSI MEG Trident X.jpg",
        description: "Slim gaming PC with Intel Core i7 processor, NVIDIA RTX 3080 GPU, and RGB lighting effects."
    },
    {
        title: "Samsung Odyssey G7",
        price: 8.00,
        image: "../images/PC-Setup/Samsung Odyssey G7.jpg",
        description: "27-inch curved gaming monitor with QHD resolution, 240Hz refresh rate, and immersive display."
    },
    
];

// Container
const container = document.getElementById("productsContainer");

// Generate cards
products.forEach(product => {
    container.innerHTML += `
        <div class="col-12 col-sm-6 col-lg-3">
            <div class="card shadow-sm h-100 d-flex flex-column">
                <img src="${product.image}" class="card-img-top" alt="${product.title}">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title mt-2">${product.title}</h5>

                    <p class="fw-bold text-success fs-5">$${product.price}</p>
                    <p class="text-muted small">${product.description}</p>

                    <div class="mt-auto">
                        <button class="btn btn-primary w-100 add-to-cart-btn"
                            data-title="${product.title}"
                            data-price="${product.price}"
                            data-img="${product.image}">
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
});
