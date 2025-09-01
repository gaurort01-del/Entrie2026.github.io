
 // FAQ script funcion

 document.addEventListener("DOMContentLoaded", () => {
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach(item => {
    item.addEventListener("click", () => {
      // Cierra todos los demás
      faqItems.forEach(el => {
        if (el !== item) el.classList.remove("active");
      });

      // Alterna el clicado
      item.classList.toggle("active");
    });
  });
});



// Mobile Menu Toggle
        const menuToggle = document.querySelector('.menu-toggle');
        const menuNav = document.querySelector('.menuNav');
        
        menuToggle.addEventListener('click', () => {
            menuNav.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
        
        // Slider functionality
        const slides = document.querySelectorAll('.slide');
        const dots = document.querySelectorAll('.dot');
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        
        let currentSlide = 0;
        
        function showSlide(n) {
            slides.forEach(slide => slide.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));
            
            currentSlide = (n + slides.length) % slides.length;
            
            slides[currentSlide].classList.add('active');
            dots[currentSlide].classList.add('active');
        }
        
        function nextSlide() {
            showSlide(currentSlide + 1);
        }
        
        function prevSlide() {
            showSlide(currentSlide - 1);
        }
        
        // Auto slide
        let slideInterval = setInterval(nextSlide, 5000);
        
        // Event listeners
        nextBtn.addEventListener('click', () => {
            clearInterval(slideInterval);
            nextSlide();
            slideInterval = setInterval(nextSlide, 5000);
        });
        
        prevBtn.addEventListener('click', () => {
            clearInterval(slideInterval);
            prevSlide();
            slideInterval = setInterval(nextSlide, 5000);
        });
        
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                clearInterval(slideInterval);
                showSlide(index);
                slideInterval = setInterval(nextSlide, 5000);
            });
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!menuNav.contains(e.target)) {
                if (e.target !== menuToggle && !menuToggle.contains(e.target)) {
                    menuNav.classList.remove('active');
                    menuToggle.classList.remove('active');
                }
            }
        });

 // para cambiar la pagina de lenguaje

    
  const langSwitcher = document.getElementById('languageSwitcher');
  
  langSwitcher.addEventListener('change', function() {
    const lang = this.value;

    // Ejemplo: recarga la página en la ruta del idioma
    if (lang === 'en') {
      window.location.href = '/en/index.html';
    } else if (lang === 'es') {
      window.location.href = '/es/index.html';
    } else if (lang === 'fr') {
      window.location.href = '/fr/index.html';
    }
  });


  const params = new URLSearchParams(window.location.search);
const type = params.get("type");

// Mostrar solo el formulario correspondiente
if (type) {
  const form = document.getElementById(type);
  if (form) form.classList.add("active");
}