document.addEventListener('DOMContentLoaded', () => {

    // --- AÑO FOOTER ---
    document.getElementById("year").textContent = new Date().getFullYear();

    // --- MENÚ MÓVIL ---
    const menuBtn = document.getElementById("menuToggle");
    const menu = document.getElementById("main-menu");

    menuBtn.addEventListener("click", () => {
        menu.classList.toggle("show");
        // Cambiar icono
        const icon = menuBtn.querySelector("i");
        if(menu.classList.contains("show")){
            icon.classList.remove("fa-bars");
            icon.classList.add("fa-times");
        } else {
            icon.classList.remove("fa-times");
            icon.classList.add("fa-bars");
        }
    });

    // Cerrar menú al hacer clic en enlace
    document.querySelectorAll(".nav a").forEach(link => {
        link.addEventListener("click", () => {
            menu.classList.remove("show");
            menuBtn.querySelector("i").classList.remove("fa-times");
            menuBtn.querySelector("i").classList.add("fa-bars");
        });
    });

    // --- SLIDER CON FADE ---
    const slides = document.querySelectorAll(".slide");
    const nextBtn = document.getElementById("next");
    const prevBtn = document.getElementById("prev");
    let current = 0;
    let autoSlide;

    function updateSlide(index) {
        slides.forEach(s => s.classList.remove("active"));
        
        if(index >= slides.length) current = 0;
        else if(index < 0) current = slides.length - 1;
        else current = index;

        slides[current].classList.add("active");
    }

    function next() { updateSlide(current + 1); }
    function prev() { updateSlide(current - 1); }

    if(nextBtn) {
        nextBtn.addEventListener("click", () => { next(); resetTimer(); });
        prevBtn.addEventListener("click", () => { prev(); resetTimer(); });
    }

    function startTimer() { autoSlide = setInterval(next, 4000); }
    function resetTimer() { clearInterval(autoSlide); startTimer(); }
    
    startTimer();

    // --- TABS ---
    const tabs = document.querySelectorAll(".tab");
    const contents = document.querySelectorAll(".tab-content");

    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            tabs.forEach(t => t.classList.remove("active"));
            contents.forEach(c => c.classList.remove("active"));

            tab.classList.add("active");
            document.getElementById(tab.dataset.tab).classList.add("active");
        });
    });

    // --- FORMULARIO ---
    document.getElementById("contactForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const btn = e.target.querySelector("button");
        const original = btn.textContent;
        btn.textContent = "ENVIANDO DATOS...";
        btn.style.opacity = "0.7";
        
        setTimeout(() => {
            alert("¡Mensaje interceptado! Nos pondremos en contacto.");
            e.target.reset();
            btn.textContent = original;
            btn.style.opacity = "1";
        }, 1500);
    });
});