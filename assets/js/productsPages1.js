const products = [
    {
        title: "2.0 Speakers",
        price: 16.00,
        image: "../images/Gaming-Accessories/2.0 Speakers.jpeg",
        description: "Small stereo speakers, ideal for desktop setups."
    },
    {
        title: "2.1 Speakers",
        price: 12.99,
        image: "../images/Gaming-Accessories/2.1 Speakers.jpeg",
        description: "Speakers with subwoofer, better sound for music and games."
    },
    {
        title: "Bluetooth Speakers",
        price: 89.99,
        image: "../images/Gaming-Accessories/Bluetooth Speakers.jpg",
        description: "Wireless Bluetooth speakers, easy to carry and use."
    },
    {
        title: "DualSense",
        price: 49.99,
        image: "../images/Gaming-Accessories/DualSense.jpg",
        description: "Advanced PS5 controller with haptic feedback, adaptive triggers, and integrated speaker."
    },
    {
        title: "DualShock 4",
        price: 100.99,
        image: "../images/Gaming-Accessories/DualShock 4.jpg",
        description: "PS4 controller with precise analog sticks, directional buttons, and built-in microphone."
    },
    {
        title: "Gaming Headset",
        price: 50.99,
        image: "../images/Gaming-Accessories/Gaming Headset.jpeg",
        description: "Headset with microphone, 7.1 surround sound, ideal for competitive gaming."
    },
    {
        title: "HyperX Cloud II",
        price: 10.99,
        image: "../images/Gaming-Accessories/HyperX Cloud II.jpeg",
        description: "Over-ear gaming headset with 7.1 surround sound and detachable microphone."
    },
    {
        title: "Logitech G502 Hero",
        price: 30.99,
        image: "../images/Gaming-Accessories/Logitech G502 Hero.jpg",
        description: "Wired gaming mouse with adjustable DPI and programmable buttons."
    }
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
