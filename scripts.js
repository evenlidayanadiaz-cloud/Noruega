document.addEventListener('DOMContentLoaded', () => {
    initAllDynamicElements();
});

function initAllDynamicElements() {
    initDropdownMenus();
    initPersonalizedMessages();
    initImageSlider();
    initMobileMenu();
    testBrowserCompatibility();
}

function initDropdownMenus() {
    const nav = document.querySelector('nav');
    if (!nav) return;
    
    const menuStructure = [
        {
            triggerText: ['Cultura', 'Culture'],
            items: [
                { href: "cultura.html#lecturas", key: "dropdown_cultura1", text: "Lecturas Recomendadas" },
                { href: "cultura.html", key: "dropdown_cultura2", text: "Tradiciones" },
                { href: "cultura.html#highlights", key: "dropdown_cultura3", text: "Puntos Destacados" }
            ]
        },
        {
            triggerText: ['Monumentos', 'Monuments'],
            items: [
                { href: "monumentos.html#curiosidades", key: "dropdown_monu1", text: "Curiosidades" },
                { href: "monumentos.html#datos", key: "dropdown_monu2", text: "Datos Sorprendentes" },
                { href: "monumentos.html", key: "dropdown_monu3", text: "Patrimonio" }
            ]
        }
    ];

    const navLinks = nav.querySelectorAll('a');
    
    navLinks.forEach(link => {
        menuStructure.forEach(menu => {
            if (menu.triggerText.some(text => link.textContent.includes(text))) {
                const dropdownContainer = document.createElement('div');
                dropdownContainer.className = 'dropdown-trigger';
                
                link.parentNode.insertBefore(dropdownContainer, link);
                dropdownContainer.appendChild(link);
                
                const arrowIcon = document.createElement('i');
                arrowIcon.className = 'fas fa-chevron-down';
                arrowIcon.style.marginLeft = '5px';
                arrowIcon.style.fontSize = '12px';
                link.appendChild(arrowIcon);
                
                const dropdownContent = document.createElement('div');
                dropdownContent.className = 'dropdown-content';
                
                menu.items.forEach(item => {
                    const dropdownLink = document.createElement('a');
                    dropdownLink.href = item.href;
                    dropdownLink.setAttribute('data-key', item.key);
                    dropdownLink.textContent = item.text;
                    dropdownContent.appendChild(dropdownLink);
                });
                
                dropdownContainer.appendChild(dropdownContent);
                
                if (window.innerWidth > 768) {
                    let hideTimeout;
                    
                    dropdownContainer.addEventListener('mouseenter', () => {
                        clearTimeout(hideTimeout);
                        dropdownContent.style.display = 'block';
                    });
                    
                    dropdownContainer.addEventListener('mouseleave', (e) => {
                        hideTimeout = setTimeout(() => {
                            if (!dropdownContent.matches(':hover')) {
                                dropdownContent.style.display = 'none';
                            }
                        }, 100);
                    });
                    
                    dropdownContent.addEventListener('mouseenter', () => {
                        clearTimeout(hideTimeout);
                    });
                    
                    dropdownContent.addEventListener('mouseleave', () => {
                        hideTimeout = setTimeout(() => {
                            dropdownContent.style.display = 'none';
                        }, 100);
                    });
                } else {

                    link.addEventListener('click', (e) => {
                        if (window.innerWidth <= 768) {
                            e.preventDefault();
                            const isActive = dropdownContainer.classList.contains('dropdown-active');
                            
                            document.querySelectorAll('.dropdown-active').forEach(dropdown => {
                                if (dropdown !== dropdownContainer) {
                                    dropdown.classList.remove('dropdown-active');
                                }
                            });
                            
                            dropdownContainer.classList.toggle('dropdown-active');
                            dropdownContent.style.display = isActive ? 'none' : 'block';
                        }
                    });
                }
            }
        });
    });
}

function initPersonalizedMessages() {
    const mensajeDiv = document.getElementById('mensaje-bienvenida');
    if (mensajeDiv) {
        const hora = new Date().getHours();
        let translationKey;

        if (hora >= 6 && hora < 12) {
            translationKey = "msg_manana";
        } else if (hora >= 12 && hora < 19) {
            translationKey = "msg_tarde";
        } else if (hora >= 19 || hora < 5) {
            translationKey = "msg_noche";
        } else {
            translationKey = "msg_madrugada";
        }
        
        mensajeDiv.setAttribute('data-key', translationKey);
        mensajeDiv.innerHTML = `<span></span>`;

        if (typeof translatePage === 'function') {
            const currentLang = localStorage.getItem('selectedLanguage') || 'es';
            translatePage(currentLang);
        }
    }
}

function initImageSlider() {
    const sliderContainer = document.querySelector('.slider-container');
    if (sliderContainer) {
        
        const images = [
            { src: 'images/img_1.jpg', alt: 'Paisaje de Noruega con casas en la costa y montañas nevadas' },
            { src: 'images/img_23.jpg', alt: 'Auroras boreales sobre una ciudad costera nevada' },
            { src: 'images/img_12.jpg', alt: 'Barco navegando por un fiordo entre montañas verdes' },
            { src: 'images/img_20.jpg', alt: 'Pueblo de casitas rojas en las Islas Lofoten' }
        ];

        let currentIndex = 0;
        let slideElements = [];
        let dotsElements = [];
        const dotsContainer = document.getElementById('slider-dots');
        let slideInterval;
        
        images.forEach((img, index) => {

            const imgElement = document.createElement('img');
            imgElement.src = img.src;
            imgElement.alt = img.alt;
            imgElement.className = 'slider-image';
            sliderContainer.appendChild(imgElement);
            slideElements.push(imgElement);

            const dotElement = document.createElement('span');
            dotElement.className = 'dot';
            dotElement.setAttribute('role', 'tab');
            dotElement.setAttribute('aria-label', `Ir al slide ${index + 1}`);
            dotElement.addEventListener('click', () => goToSlide(index));
            dotsContainer.appendChild(dotElement);
            dotsElements.push(dotElement);
        });

        function goToSlide(index) {
            if (index < 0) {
                index = images.length - 1;
            } else if (index >= images.length) {
                index = 0;
            }

            slideElements.forEach(el => el.classList.remove('active'));
            dotsElements.forEach(el => el.classList.remove('active'));

            slideElements[index].classList.add('active');
            dotsElements[index].classList.add('active');
            
            currentIndex = index;
            
            resetAutoSlide();
        }
        
        function startAutoSlide() {
            slideInterval = setInterval(() => {
                goToSlide(currentIndex + 1);
            }, 5000);
        }
        
        function resetAutoSlide() {
            clearInterval(slideInterval);
            startAutoSlide();
        }
        
        goToSlide(0);
        startAutoSlide();

        document.getElementById('prev-slide').addEventListener('click', () => {
            goToSlide(currentIndex - 1);
        });
        
        document.getElementById('next-slide').addEventListener('click', () => {
            goToSlide(currentIndex + 1);
        });

        sliderContainer.addEventListener('mouseenter', () => {
            clearInterval(slideInterval);
        });
        
        sliderContainer.addEventListener('mouseleave', () => {
            startAutoSlide();
        });
    }
}

function initMobileMenu() {
    const menuToggle = document.getElementById('hamburger-toggle');
    const header = document.querySelector('header');
    const nav = document.querySelector('nav');

    if (menuToggle && header && nav) {
        function closeMenuOutside(event) {
            if (header.classList.contains('nav-open') && !header.contains(event.target)) {
                header.classList.remove('nav-open');
                const icon = menuToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
                document.removeEventListener('click', closeMenuOutside, true);
                
                document.querySelectorAll('.dropdown-active').forEach(dropdown => {
                    dropdown.classList.remove('dropdown-active');
                });
            }
        }

        menuToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            
            header.classList.toggle('nav-open');
            const icon = menuToggle.querySelector('i');
            
            if (header.classList.contains('nav-open')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
                nav.style.display = 'flex';
                document.addEventListener('click', closeMenuOutside, true);
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
                document.removeEventListener('click', closeMenuOutside, true);
            }
        });

        nav.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    }
}


function testBrowserCompatibility() {
    console.log('=== PRUEBAS DE COMPATIBILIDAD ===');
    console.log('Hover support:', 'onmouseover' in window);
    console.log('Touch support:', 'ontouchstart' in window);
    console.log('ES6 support:', 'Promise' in window);
    console.log('LocalStorage support:', 'localStorage' in window);
    console.log('==============================');
}

window.addEventListener('resize', () => {
    const nav = document.querySelector('nav');
    const header = document.querySelector('header');
    
    const dropdowns = document.querySelectorAll('.dropdown-content');
    dropdowns.forEach(dropdown => {
        if (window.innerWidth > 768) {
            dropdown.style.display = 'none';
            if (header && header.classList.contains('nav-open')) {
                header.classList.remove('nav-open');
                const menuToggle = document.getElementById('hamburger-toggle');
                if (menuToggle) {
                    const icon = menuToggle.querySelector('i');
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        } else {
            dropdown.style.display = '';
        }
    });

    if (nav && window.innerWidth > 768) {
        nav.style.display = 'flex';
    } else if (nav && window.innerWidth <= 768) {
        if (!header.classList.contains('nav-open')) {
            nav.style.display = 'none';
        }
    }
});