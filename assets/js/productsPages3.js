const products = [
    {
        title: "AKRacing Core Series EX",
        price: 16.00,
        image: "../images/Simulators-VR/AKRacing Core Series EX.jpg",
        description: "Comfortable gaming chair with wide seat, breathable material, and adjustable features."
    },
    {
        title: "DXRacer Formula Series",
        price: 15.00,
        image: "../images/Simulators-VR/DXRacer Formula Series.jpg",
        description: "High-back racing-style gaming chair with adjustable armrests and recline."
    },
    {
        title: "HTC Vive Pro 2",
        price: 40.00,
        image: "../images/Simulators-VR/HTC Vive Pro 2.jpg",
        description: "Premium VR headset with 5K resolution, wide field of view, and precise tracking."
    },
    {
        title: "Logitech Extreme 3D Pro",
        price: 60.00,
        image: "../images/Simulators-VR/Logitech Extreme 3D Pro.jpg",
        description: "High-quality racing wheel with pedals, compatible with PS4, PS5, and PC."
    },
    {
        title: "Logitech G29 Racing Wheel",
        price: 33.00,
        image: "../images/Simulators-VR/Logitech G29 Racing Wheel.jpeg",
        description: "High-quality racing wheel with pedals, compatible with PS4, PS5, and PC."
    },
    {
        title: "Oculus Quest 2",
        price: 55.00,
        image: "../images/Simulators-VR/Oculus Quest 2.jpg",
        description: "Standalone VR headset with high-resolution display and wireless capability."
    },
    {
        title: "Saitek X52 Flight Control System",
        price: 40.00,
        image: "../images/Simulators-VR/Saitek X52 Flight Control System.jpg",
        description: "Joystick with throttle and multifunction LCD panel, ideal for flight simulation."
    },
    {
        title: "Secretlab Titan Evo 2022",
        price: 80.00,
        image: "../images/Simulators-VR/Secretlab Titan Evo 2022.jpeg",
        description: "Ergonomic gaming chair with adjustable lumbar support and premium materials."
    },
    {
        title: "Thrustmaster HOTAS Warthog",
        price: 90.00,
        image: "../images/Simulators-VR/Thrustmaster HOTAS Warthog.jpg",
        description: "Advanced joystick for flight simulators with throttle and precise controls."
    },
    {
        title: "Thrustmaster T300 RS",
        price: 65.00,
        image: "../images/Simulators-VR/Thrustmaster T300 RS.jpg",
        description: "Professional force feedback racing wheel with realistic driving experience."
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
