const menuTabs = document.querySelectorAll('.menu-tab');
        // Mobile menu toggle
        document.getElementById('mobile-menu-button').addEventListener('click', function() {
            const menu = document.getElementById('mobile-menu');
            menu.classList.toggle('hidden');
        });
        
        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                    
                    // Close mobile menu if open
                    const mobileMenu = document.getElementById('mobile-menu');
                    if (!mobileMenu.classList.contains('hidden')) {
                        mobileMenu.classList.add('hidden');
                    }
                }
            });
        });
        
    // Menú 
        menuTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Quitar activo a todos
            menuTabs.forEach(t => {
                t.classList.remove('bg-amber-700', 'text-white');
                t.classList.add('bg-white', 'text-amber-800');
            });

            // Activar el clicado
            this.classList.remove('bg-white', 'text-amber-800');
            this.classList.add('bg-amber-700', 'text-white');

            // Categoría seleccionada
            const category = this.getAttribute('data-category');

            // Ocultar todo
            document.querySelectorAll('.menu-item').forEach(item => {
                item.classList.add('hidden');
            });

            // Mostrar solo la categoría elegida
            document.querySelectorAll(`.category-${category}`).forEach(item => {
                item.classList.remove('hidden');
            });
        });
    });

    // --- Mostrar una categoría por defecto al cargar ---
    const defaultCategory = 'bebidas'; // Cambia a 'comidas' o 'postres' si quieres otra
    document.querySelector(`.menu-tab[data-category="${defaultCategory}"]`)?.click();
    // Menú 

        
        // Form submission
        document.getElementById('reservation-form').addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const date = document.getElementById('date').value;
            const time = document.getElementById('time').value;
            const guests = document.getElementById('guests').value;
            
            // Simple validation
            if (!name || !email || !phone || !date || !time || !guests) {
                alert('Por favor, complete todos los campos.');
                return;
            }
            
            // In a real app, you would send this data to a server
            alert(`¡Gracias por tu reserva, ${name}!\nHemos recibido tu solicitud para ${guests} personas el ${date} a las ${time}.\nTe contactaremos para confirmar.`);
            
            // Reset form
            this.reset();
        });
        
        // Add animation class when elements come into view
        const animateOnScroll = () => {
            const elements = document.querySelectorAll('.animate-fade-in');
            
            elements.forEach(element => {
                const elementPosition = element.getBoundingClientRect().top;
                const screenPosition = window.innerHeight / 1.3;
                
                if (elementPosition < screenPosition) {
                    element.classList.add('animate-fade-in');
                }
            });
        };
        
        window.addEventListener('scroll', animateOnScroll);
        window.addEventListener('load', animateOnScroll);