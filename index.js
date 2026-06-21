// ==========================================================================
// Cozy Corner Client-side Interactions
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {

    // 1. Menu Data Structure
    const menuItems = [
        {
            id: 'iced-coffee',
            nameAr: 'قهوة مثلجة',
            nameEn: 'Iced Coffee',
            desc: 'مشروب قهوة مثلج كريمي وغني ومحضر بعناية فائقة، مغطى بطبقة من الكريمة المخفوقة الغنية وصوص الشوكولاتة اللذيذ ليعطيك الانتعاش المثالي طوال اليوم.',
            price: '18 د.ل',
            img: 'assets/iced_coffee_hero_transparent.png',
            themeBg: '#F3E8DB', // Creamy light coffee beige
            textColor: '#2B1810'
        },
        {
            id: 'hot-cocoa',
            nameAr: 'كاكاو ساخن',
            nameEn: 'Hot Cocoa',
            desc: 'كاكاو ساخن فاخر وغني، معد من قطع الكاكاو البلجيكي الحقيقي والحليب الساخن المبخر، يعلوه طبقة من الكريمة المخفوقة وحبات المارشملو الصغيرة الذائبة.',
            price: '15 د.ل',
            img: 'assets/hot_cocoa.png',
            themeBg: '#3E2519', // Deep chocolate brown
            textColor: '#EDE0D4'
        },
        {
            id: 'pumpkin-spice-pie',
            nameAr: 'فطيرة اليقطين بالبهارات',
            nameEn: 'Pumpkin Spice Pie',
            desc: 'شريحة من فطيرة اليقطين الخريفية الدافئة والمخبوزة يدوياً بقشرة مقرمشة، مع بهارات القرفة وجوزة الطيب والقرنفل الزكية، تُقدم مع الكريمة المخفوقة الطازجة.',
            price: '22 د.ل',
            img: 'assets/pumpkin_spice_pie.png',
            themeBg: '#E28743', // Warm pumpkin orange
            textColor: '#2B1810'
        },
        {
            id: 'lemon-tart',
            nameAr: 'تارت الليمون',
            nameEn: 'Lemon Tart',
            desc: 'شريحة تارت فرنسي كلاسيكي بقشرة بسكويت مقرمشة وحشوة كاسترد الليمون الحامض الحلو المتوازن، مزينة بتموجات الميرنغ الإيطالي المحمص برقة.',
            price: '19 د.ل',
            img: 'assets/lemon_tart.png',
            themeBg: '#FAF0D7', // Soft lemon yellow cream
            textColor: '#2B1810'
        },
        {
            id: 'truffle-cake',
            nameAr: 'كعكة الترافل والشوكولاتة',
            nameEn: 'Truffle Cake',
            desc: 'شريحة كعكة الشوكولاتة الداكنة الفاخرة المليئة بطبقات غنية من موس ترافل الشوكولاتة البلجيكية، والمغطاة بطبقة غاناش لامعة ولفائف الشوكولاتة الأنيقة.',
            price: '25 د.ل',
            img: 'assets/truffle_cake.png',
            themeBg: '#25150E', // Decadent dark chocolate brown
            textColor: '#EDE0D4'
        },
        {
            id: 'creme-caramel',
            nameAr: 'كريم كراميل فاخر',
            nameEn: 'Crème Caramel',
            desc: 'حلوى الكريم كراميل (الفلان) الكلاسيكية بقوامها المخملي الناعم والذائب في الفم، تُقدم مبردة مع صوص الكراميل الذهبي الغني الذي يغمرها بنكهة دافئة.',
            price: '17 د.ل',
            img: 'assets/creme_caramel.png',
            themeBg: '#EED6B3', // Soft golden caramel beige
            textColor: '#2B1810'
        }
    ];

    let currentIndex = 0;
    let isTransitioning = false;

    // DOM Elements
    const menuSection = document.getElementById('menu');
    const displayBox = document.getElementById('menuDisplayBox');
    const displayImg = document.getElementById('displayProductImg');
    const displayTitle = document.getElementById('displayProductTitle');
    const displayDesc = document.getElementById('displayProductDesc');
    const displayPrice = document.getElementById('displayProductPrice');
    const prevArrow = document.getElementById('prevArrow');
    const nextArrow = document.getElementById('nextArrow');
    const cardsTray = document.getElementById('menuCardsTray');
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    // 2. Generate Thumbnail Cards
    function generateCards() {
        cardsTray.innerHTML = '';
        menuItems.forEach((item, index) => {
            const card = document.createElement('div');
            card.classList.add('menu-card');
            if (index === currentIndex) {
                card.classList.add('active');
            }
            
            card.innerHTML = `
                <img src="${item.img}" alt="${item.nameAr}" class="menu-card-img">
                <span class="menu-card-name">${item.nameAr}</span>
            `;
            
            card.addEventListener('click', () => {
                if (index !== currentIndex && !isTransitioning) {
                    switchItem(index);
                }
            });
            
            cardsTray.appendChild(card);
        });
    }

    // 3. Switch Menu Item with Animations
    function switchItem(index) {
        isTransitioning = true;
        currentIndex = index;
        const item = menuItems[index];

        // Add class to trigger fade-out transition
        displayImg.classList.add('switching');
        displayTitle.classList.add('switching');
        displayDesc.classList.add('switching');

        // Transition active cards
        const allCards = document.querySelectorAll('.menu-card');
        allCards.forEach((card, idx) => {
            if (idx === index) {
                card.classList.add('active');
                card.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
            } else {
                card.classList.remove('active');
            }
        });

        // Wait for fade-out to finish (300ms matches css transition length roughly)
        setTimeout(() => {
            // Update contents
            displayImg.src = item.img;
            displayImg.alt = item.nameAr;
            displayTitle.textContent = item.nameAr;
            displayDesc.textContent = item.desc;
            displayPrice.textContent = item.price;

            // Shift theme colors on the main section container
            menuSection.style.setProperty('--menu-theme-color', item.themeBg);
            menuSection.style.setProperty('--menu-text-color', item.textColor);
            
            // Adjust card text styles based on contrast if needed
            if (item.textColor === '#EDE0D4') {
                displayBox.style.background = 'rgba(43, 24, 16, 0.45)';
                displayBox.style.borderColor = 'rgba(237, 224, 212, 0.2)';
                displayBox.style.color = '#EDE0D4';
                displayDesc.style.color = 'rgba(237, 224, 212, 0.8)';
            } else {
                displayBox.style.background = 'rgba(255, 255, 255, 0.45)';
                displayBox.style.borderColor = 'rgba(255, 255, 255, 0.4)';
                displayBox.style.color = '#2B1810';
                displayDesc.style.color = 'rgba(43, 24, 16, 0.8)';
            }

            // Trigger fade-in
            displayImg.classList.remove('switching');
            displayTitle.classList.remove('switching');
            displayDesc.classList.remove('switching');
            
            isTransitioning = false;
        }, 300);
    }

    // 4. Arrow navigation
    prevArrow.addEventListener('click', () => {
        if (!isTransitioning) {
            let targetIndex = currentIndex - 1;
            if (targetIndex < 0) {
                targetIndex = menuItems.length - 1;
            }
            switchItem(targetIndex);
        }
    });

    nextArrow.addEventListener('click', () => {
        if (!isTransitioning) {
            let targetIndex = currentIndex + 1;
            if (targetIndex >= menuItems.length) {
                targetIndex = 0;
            }
            switchItem(targetIndex);
        }
    });

    // 5. Mobile Hamburger Navigation
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('open');
        navMenu.classList.toggle('open');
    });

    // Close menu when navigation link is clicked
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('open');
            navMenu.classList.remove('open');
            
            // Set active state on nav links
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });

    // Initial setup
    generateCards();
    // Set default initial theme properties
    menuSection.style.setProperty('--menu-theme-color', menuItems[0].themeBg);
    menuSection.style.setProperty('--menu-text-color', menuItems[0].textColor);

});
