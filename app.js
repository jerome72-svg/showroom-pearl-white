
/* =========================================================
   FAIRWAYS CARS
   Showroom Application Logic
   ========================================================= */

'use strict';


/* =========================================================
   VEHICLE INVENTORY
   ========================================================= */

const vehicles = [

    {
        id: 1,

        name: 'Porsche 911 Carrera (992)',
        category: 'Performance Coupe',
        price: 74950,
        finance: 889,
        year: 2023,
        mileage: '11,400 miles',
        fuel: 'Petrol',
        transmission: 'Automatic',
        power: 385,
        acceleration: '4.2s',
        engine: '3.0L TWIN-TURBO · PDK AUTO',
        history: 'Full Service History',

        colors: [
            {
                name: 'Guards Red',
                hex: '#C81E1E',
                image: './assets/car1-red.png'
            },
            {
                name: 'Shark Blue',
                hex: '#1D4ED8',
                image: './assets/car1-blue.png'
            },
            {
                name: 'Jet Black Metallic',
                hex: '#18181B',
                image: './assets/car1-black.png'
            }
        ]
    },


    {
        id: 2,

        name: 'BMW M3 Competition',
        category: 'Performance Saloon',
        price: 62490,
        finance: 745,
        year: 2023,
        mileage: '14,200 miles',
        fuel: 'Petrol',
        transmission: 'Automatic',
        power: 510,
        acceleration: '3.5s',
        engine: '3.0L M TWINPOWER · XDRIVE',
        history: '1 Owner',

        colors: [
            {
                name: 'Isle of Man Green',
                hex: '#047857',
                image: './assets/car2-green.png'
            },
            {
                name: 'Toronto Red',
                hex: '#B91C1C',
                image: './assets/car2-red.png'
            },
            {
                name: 'Brooklyn Grey',
                hex: '#94A3B8',
                image: './assets/car2-grey.png'
            }
        ]
    },


    {
        id: 3,

        name: 'Audi RS6 Avant',
        category: 'Performance Estate',
        price: 79950,
        finance: 949,
        year: 2022,
        mileage: '18,900 miles',
        fuel: 'Petrol',
        transmission: 'Tiptronic',
        power: 600,
        acceleration: '3.6s',
        engine: '4.0L V8 TFSI · QUATTRO',
        history: 'Carbon Pack',

        colors: [
            {
                name: 'Nardo Grey',
                hex: '#64748B',
                image: './assets/car3-grey.png'
            },
            {
                name: 'Navarra Blue',
                hex: '#1E3A8A',
                image: './assets/car3-blue.png'
            },
            {
                name: 'Tango Red',
                hex: '#991B1B',
                image: './assets/car3-red.png'
            }
        ]
    },


    {
        id: 4,

        name: 'Range Rover Sport',
        category: 'Luxury SUV',
        price: 68500,
        finance: 815,
        year: 2023,
        mileage: '15,100 miles',
        fuel: 'Diesel Hybrid',
        transmission: 'Automatic',
        power: 300,
        acceleration: '6.3s',
        engine: '3.0L D300 AUTOBIOGRAPHY · AWD',
        history: 'Panoramic Roof',

        colors: [
            {
                name: 'Santorini Black',
                hex: '#111827',
                image: './assets/car4-black.png'
            },
            {
                name: 'Fuji White',
                hex: '#F1F5F9',
                image: './assets/car4-white.png'
            },
            {
                name: 'Carpathian Grey',
                hex: '#475569',
                image: './assets/car4-silver.png'
            }
        ]
    }

];


/* =========================================================
   APPLICATION STATE
   ========================================================= */

let activeVehicleIndex = 0;
let activeColorIndex = 0;
let imageSwitchTimer = null;


/* =========================================================
   DOM REFERENCES
   ========================================================= */

const elements = {

    heroImage: document.getElementById('hero-car-image'),

    activeColorName: document.getElementById('active-color-name'),
    heroPrice: document.getElementById('hero-price'),

    heroCategory: document.getElementById('hero-category'),
    heroRegistration: document.getElementById('hero-registration'),

    vehicleName: document.getElementById('vehicle-name'),
    vehicleSubtitle: document.getElementById('vehicle-subtitle'),

    specYear: document.getElementById('spec-year'),
    specMileage: document.getElementById('spec-mileage'),
    specFuel: document.getElementById('spec-fuel'),
    specTransmission: document.getElementById('spec-transmission'),

    specEngine: document.getElementById('spec-engine'),
    specPower: document.getElementById('spec-power'),
    specAcceleration: document.getElementById('spec-acceleration'),
    specFinance: document.getElementById('spec-finance'),
    specHistory: document.getElementById('spec-history'),

    swatches: document.getElementById('color-swatches'),
    vehicleGrid: document.getElementById('vehicle-grid'),

    viewStockButton: document.getElementById('view-stock-button'),
    enquireButton: document.getElementById('enquire-button'),

    backToTop: document.getElementById('back-to-top'),

    chatToggle: document.getElementById('chat-toggle'),
    chatClose: document.getElementById('chat-close'),
    chatDrawer: document.getElementById('chat-drawer'),
    chatOverlay: document.getElementById('chat-overlay')

};


/* =========================================================
   UTILITIES
   ========================================================= */

function formatCurrency(value) {

    return new Intl.NumberFormat('en-GB', {
        style: 'currency',
        currency: 'GBP',
        maximumFractionDigits: 0
    }).format(value);

}


function imageFallback() {

    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675">
            <rect width="1200" height="675" fill="#07080A"/>
            <path d="M0 500 H1200" stroke="#272B32" stroke-width="2"/>
            <text
                x="50%"
                y="47%"
                fill="#94A3B8"
                font-family="Arial"
                font-size="27"
                text-anchor="middle"
            >
                FAIRWAYS CARS
            </text>
            <text
                x="50%"
                y="54%"
                fill="#64748B"
                font-family="Arial"
                font-size="17"
                text-anchor="middle"
            >
                VEHICLE IMAGE PREVIEW
            </text>
        </svg>
    `)}`;

}


function applyImageFallback(img) {

    img.onerror = function () {

        this.onerror = null;
        this.src = imageFallback();

    };

}


/* =========================================================
   IMAGE PRELOADING
   ========================================================= */

function preloadVehicleImages() {

    vehicles.forEach(vehicle => {

        vehicle.colors.forEach(color => {

            const image = new Image();

            image.src = color.image;

        });

    });

}


/* =========================================================
   ACTIVE VEHICLE AND COLOUR
   ========================================================= */

function getActiveVehicle() {

    return vehicles[activeVehicleIndex];

}


function getActiveColor() {

    return getActiveVehicle().colors[activeColorIndex];

}


/* =========================================================
   HERO IMAGE SWITCHING
   Smooth 220ms crossfade
   ========================================================= */

function switchHeroImage(imagePath, vehicleName, colorName) {

    clearTimeout(imageSwitchTimer);

    const heroImage = elements.heroImage;

    heroImage.classList.add('is-switching');

    const nextImage = new Image();

    nextImage.onload = function () {

        imageSwitchTimer = setTimeout(() => {

            heroImage.src = imagePath;
            heroImage.alt = `${vehicleName} in ${colorName}`;

            heroImage.classList.remove('is-switching');

        }, 110);

    };

    nextImage.onerror = function () {

        imageSwitchTimer = setTimeout(() => {

            heroImage.src = imageFallback();
            heroImage.alt = 'Fairways vehicle image preview';

            heroImage.classList.remove('is-switching');

        }, 110);

    };

    nextImage.src = imagePath;

}


/* =========================================================
   RENDER VEHICLE SPECIFICATIONS
   ========================================================= */

function renderSpecifications() {

    const vehicle = getActiveVehicle();

    elements.vehicleName.textContent = vehicle.name;

    elements.vehicleSubtitle.textContent = vehicle.category;

    elements.heroPrice.textContent = formatCurrency(vehicle.price);

    elements.heroCategory.textContent =
        vehicle.category.toUpperCase();

    elements.heroRegistration.textContent =
        `${vehicle.year} REGISTRATION`;

    elements.specYear.textContent = vehicle.year;

    elements.specMileage.textContent = vehicle.mileage;

    elements.specFuel.textContent = vehicle.fuel;

    elements.specTransmission.textContent = vehicle.transmission;

    elements.specEngine.textContent = vehicle.engine;

    elements.specPower.textContent = vehicle.power;

    elements.specAcceleration.textContent = vehicle.acceleration;

    elements.specFinance.textContent =
        formatCurrency(vehicle.finance);

    elements.specHistory.textContent = vehicle.history;

}


/* =========================================================
   RENDER PAINT SWATCHES
   ========================================================= */

function renderColorSwatches() {

    const vehicle = getActiveVehicle();

    elements.swatches.innerHTML = '';

    vehicle.colors.forEach((color, index) => {

        const button = document.createElement('button');

        button.type = 'button';

        button.className =
            `swatch-option ${index === activeColorIndex ? 'active' : ''}`;

        button.setAttribute(
            'aria-label',
            `Select ${color.name}`
        );

        button.setAttribute(
            'aria-pressed',
            index === activeColorIndex ? 'true' : 'false'
        );

        button.innerHTML = `

            <span
                class="swatch-circle"
                style="background-color:${color.hex}"
            ></span>

            <span class="swatch-label">
                ${color.name}
            </span>

        `;

        button.addEventListener('click', () => {

            selectColor(index);

        });

        elements.swatches.appendChild(button);

    });

}


/* =========================================================
   SELECT COLOUR
   ========================================================= */

function selectColor(colorIndex) {

    const vehicle = getActiveVehicle();

    if (!vehicle.colors[colorIndex]) return;

    activeColorIndex = colorIndex;

    const color = getActiveColor();

    elements.activeColorName.textContent =
        color.name.toUpperCase();

    switchHeroImage(
        color.image,
        vehicle.name,
        color.name
    );

    renderColorSwatches();

}


/* =========================================================
   SELECT VEHICLE
   ========================================================= */

function selectVehicle(vehicleIndex, shouldScroll = true) {

    if (!vehicles[vehicleIndex]) return;

    activeVehicleIndex = vehicleIndex;

    // Every vehicle opens in its default finish.
    activeColorIndex = 0;

    const vehicle = getActiveVehicle();
    const color = getActiveColor();

    renderSpecifications();

    elements.activeColorName.textContent =
        color.name.toUpperCase();

    switchHeroImage(
        color.image,
        vehicle.name,
        color.name
    );

    renderColorSwatches();

    renderVehicleGrid();

    if (shouldScroll) {

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

    }

}


/* =========================================================
   VEHICLE GRID RENDERER
   ========================================================= */

function renderVehicleGrid() {

    elements.vehicleGrid.innerHTML = '';

    vehicles.forEach((vehicle, index) => {

        const isActive = index === activeVehicleIndex;

        const defaultColor = vehicle.colors[0];

        const card = document.createElement('article');

        card.className =
            `vehicle-card ${isActive ? 'active-card' : ''}`;

        card.setAttribute('role', 'button');

        card.setAttribute('tabindex', '0');

        card.setAttribute(
            'aria-label',
            `View ${vehicle.name}`
        );

        card.innerHTML = `

            <div class="card-image-wrap">

                ${isActive ? `
                    <span class="card-viewing">VIEWING</span>
                ` : ''}

                <img
                    class="card-image"
                    src="${defaultColor.image}"
                    alt="${vehicle.name} in ${defaultColor.name}"
                >

                <span class="card-category">
                    ${vehicle.category.toUpperCase()}
                </span>

            </div>


            <div class="card-content">

                <div class="card-title-row">

                    <h3 class="card-title">
                        ${vehicle.name}
                    </h3>

                    <span class="card-year">
                        ${vehicle.year}
                    </span>

                </div>


                <div class="card-price">
                    ${formatCurrency(vehicle.price)}
                </div>

                <div class="card-finance">
                    From ${formatCurrency(vehicle.finance)} / month
                </div>


                <div class="card-specs">

                    <span>${vehicle.power} BHP</span>

                    <span>${vehicle.acceleration}</span>

                    <span>${vehicle.mileage}</span>

                </div>


                <div class="card-select">

                    <span>
                        ${isActive ? 'Currently Viewing' : 'Explore Vehicle'}
                    </span>

                    <span>↗</span>

                </div>

            </div>

        `;


        const cardImage = card.querySelector('.card-image');

        applyImageFallback(cardImage);


        card.addEventListener('click', () => {

            selectVehicle(index, true);

        });


        card.addEventListener('keydown', event => {

            if (
                event.key === 'Enter' ||
                event.key === ' '
            ) {

                event.preventDefault();

                selectVehicle(index, true);

            }

        });


        elements.vehicleGrid.appendChild(card);

    });

}


/* =========================================================
   SHOWROOM NAVIGATION
   ========================================================= */

elements.viewStockButton.addEventListener('click', () => {

    document.getElementById('showroom-grid').scrollIntoView({

        behavior: 'smooth',
        block: 'start'

    });

});


/* =========================================================
   BACK TO TOP BUTTON
   ========================================================= */

window.addEventListener('scroll', () => {

    if (window.scrollY > 450) {

        elements.backToTop.classList.add('visible');

    } else {

        elements.backToTop.classList.remove('visible');

    }

}, { passive: true });


elements.backToTop.addEventListener('click', () => {

    window.scrollTo({

        top: 0,
        behavior: 'smooth'

    });

});


/* =========================================================
   CHAT DRAWER
   ========================================================= */

function openChat() {

    elements.chatDrawer.classList.add('open');

    elements.chatOverlay.classList.add('open');

    elements.chatToggle.setAttribute(
        'aria-expanded',
        'true'
    );

    elements.chatDrawer.setAttribute(
        'aria-hidden',
        'false'
    );

    document.body.style.overflow = 'hidden';

    elements.chatClose.focus();

}


function closeChat() {

    elements.chatDrawer.classList.remove('open');

    elements.chatOverlay.classList.remove('open');

    elements.chatToggle.setAttribute(
        'aria-expanded',
        'false'
    );

    elements.chatDrawer.setAttribute(
        'aria-hidden',
        'true'
    );

    document.body.style.overflow = '';

}


function toggleChat() {

    const isOpen =
        elements.chatDrawer.classList.contains('open');

    if (isOpen) {

        closeChat();

    } else {

        openChat();

    }

}


elements.chatToggle.addEventListener('click', toggleChat);

elements.enquireButton.addEventListener('click', openChat);

elements.chatClose.addEventListener('click', closeChat);

elements.chatOverlay.addEventListener('click', closeChat);


document.addEventListener('keydown', event => {

    if (event.key === 'Escape') {

        closeChat();

    }

});


/* =========================================================
   INITIALISE APPLICATION
   ========================================================= */

function initialiseShowroom() {

    // Preload all 12 specified vehicle images.
    preloadVehicleImages();

    // Set default Porsche 911 Carrera.
    activeVehicleIndex = 0;
    activeColorIndex = 0;

    const firstVehicle = getActiveVehicle();
    const firstColor = getActiveColor();

    // Initial hero image.
    elements.heroImage.src = firstColor.image;

    elements.heroImage.alt =
        `${firstVehicle.name} in ${firstColor.name}`;

    // Add runtime fallback protection.
    applyImageFallback(elements.heroImage);

    // Populate the interface.
    renderSpecifications();

    renderColorSwatches();

    renderVehicleGrid();

    elements.activeColorName.textContent =
        firstColor.name.toUpperCase();

    console.log(
        'Fairways Cars showroom successfully initialised.'
    );

}


document.addEventListener(
    'DOMContentLoaded',
    initialiseShowroom
);
