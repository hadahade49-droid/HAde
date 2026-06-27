// ==========================================================================
// Cozy Corner Client-side Interactions
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {

    // 1. Menu Data Structure
    const menuItems = [
        {
            id: 'matcha-latte',
            nameAr: 'ماتشا لاتيه دافئ',
            nameEn: 'Classic Matcha Latte',
            badgeAr: 'مشروب ساخن',
            desc: 'مشروب الماتشا الياباني العضوي الفاخر، مخفوق بعناية وممزوج مع الحليب الساخن المبخر لقوام كريمي ناعم ونكهة متوازنة.',
            price: '16 د.ل',
            img: 'assets/matcha_cup_car.jpg',
            themeBg: '#EAEFE9', // Warm matcha cream
            textColor: '#2E352B'
        },
        {
            id: 'iced-matcha',
            nameAr: 'ماتشا لاتيه مثلج',
            nameEn: 'Iced Matcha Latte',
            badgeAr: 'مشروب مثلج',
            desc: 'طبقات من الماتشا اليابانية المركزة مع الحليب البارد ومكعبات الثلج، يقدم تجربة منعشة وصحية لتجديد طاقتك طوال اليوم.',
            price: '18 د.ل',
            img: 'assets/iced_matcha_latte.jpg',
            themeBg: '#DCE7DA', // Soft sage green
            textColor: '#2E352B'
        },
        {
            id: 'ds-espresso',
            nameAr: 'إسبرسو ديز الكلاسيكي',
            nameEn: 'D\'s Espresso',
            badgeAr: 'قهوة مختصة',
            desc: 'جرعة مزدوجة متوازنة من حبوب البن المحمصة بعناية فائقة من سلالة الآرابيكا الممتازة، تقدم طاقة مثالية ونكهة غنية وعميقة.',
            price: '12 د.ل',
            img: 'assets/cups_terrazzo.jpg',
            themeBg: '#F5EFE6', // Warm cream concrete
            textColor: '#352E2B'
        },
        {
            id: 'tote-bag',
            nameAr: 'حقيبة الماتشا القماشية',
            nameEn: 'Branded Tote Bag',
            badgeAr: 'منتجاتنا الملهمة',
            desc: 'حقيبة قماشية صديقة للبيئة مصنوعة من القطن العضوي المتين، بتصميم كلاسيكي رائع لبراند D\'s Matcha يحمل رسوماتنا الفنية المميزة.',
            price: '45 د.ل',
            img: 'assets/tote_bag_mockup.jpg',
            themeBg: '#E7EAE5', // Soft white gray
            textColor: '#2E352B'
        },
        {
            id: 'matcha-cap',
            nameAr: 'قبعة ديز ماتشا الأنيقة',
            nameEn: 'D\'s Matcha Cap',
            badgeAr: 'منتجاتنا الملهمة',
            desc: 'قبعة رياضية كلاسيكية من القطن الطبيعي بلون الماتشا الأخضر المميز، مطرزة بشعار D\'s Matcha باللون الأبيض، مع حزام قابل للتعديل.',
            price: '35 د.ل',
            img: 'assets/cap_mockup.jpg',
            themeBg: '#D6DFD5', // Sage gray-green
            textColor: '#2E352B'
        },
        {
            id: 'ceremony-set',
            nameAr: 'طقم تحضير الماتشا الياباني',
            nameEn: 'Matcha Ceremony Set',
            badgeAr: 'أدوات الماتشا',
            desc: 'طقم تقليدي متكامل لتحضير الماتشا في المنزل، يشمل خفاقة الخيزران (Chasen) المصنوعة يدوياً، والملعقة التقليدية، ووعاء السيراميك الفاخر.',
            price: '120 د.ل',
            img: 'assets/barista_preparing.jpg',
            themeBg: '#E9EAE7', // Plaster concrete gray
            textColor: '#2E352B'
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
    const displayBadge = document.getElementById('displayProductBadge');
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
        if (displayBadge) displayBadge.classList.add('switching');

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
            if (displayBadge) displayBadge.textContent = item.badgeAr;

            // Shift theme colors on the main section container
            menuSection.style.setProperty('--menu-theme-color', item.themeBg);
            menuSection.style.setProperty('--menu-text-color', item.textColor);
            
            // Adjust card styles based on contrast and theme
            displayBox.style.background = 'rgba(255, 255, 255, 0.75)';
            displayBox.style.borderColor = 'rgba(126, 154, 116, 0.25)';
            displayBox.style.color = item.textColor;
            displayDesc.style.color = 'rgba(46, 53, 43, 0.85)';

            // Trigger fade-in
            displayImg.classList.remove('switching');
            displayTitle.classList.remove('switching');
            displayDesc.classList.remove('switching');
            if (displayBadge) displayBadge.classList.remove('switching');
            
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

    // 6. Welcome Splash Screen Handler
    const welcomeSplash = document.getElementById('welcome-splash');
    const splashVideo = document.getElementById('splash-video');
    const skipSplash = document.getElementById('skip-splash');

    if (welcomeSplash && splashVideo) {
        // Function to fade out and hide splash
        const hideSplash = () => {
            welcomeSplash.classList.add('fade-out');
            // Enable body scrolling
            document.body.style.overflow = '';
            
            // Pause video and clean up DOM after transition
            setTimeout(() => {
                splashVideo.pause();
                welcomeSplash.remove();
            }, 800);
        };

        // Disable scrolling while splash is active
        document.body.style.overflow = 'hidden';

        // When video finishes, fade out
        splashVideo.addEventListener('ended', hideSplash);

        // Or if user clicks skip
        if (skipSplash) {
            skipSplash.addEventListener('click', hideSplash);
        }

        // Fallback: auto-hide after 8 seconds in case video fails or gets stuck
        setTimeout(() => {
            if (document.getElementById('welcome-splash')) {
                hideSplash();
            }
        }, 8000);
    }
});
