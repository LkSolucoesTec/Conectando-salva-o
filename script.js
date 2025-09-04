document.addEventListener('DOMContentLoaded', () => {

    // --- LÓGICA DO CARROSSEL DE "SOBRE NÓS" ---
    const aboutSlides = document.querySelectorAll('.about-slide');
    const aboutPrevBtn = document.querySelector('.about-control.prev');
    const aboutNextBtn = document.querySelector('.about-control.next');
    let currentAboutSlide = 0;
    let aboutSlideInterval;

    function showAboutSlide(index) {
        aboutSlides.forEach((slide, i) => {
            if (i === index) {
                slide.classList.add('active');
            } else {
                slide.classList.remove('active');
            }
        });
    }

    function nextAboutSlide() {
        currentAboutSlide = (currentAboutSlide + 1) % aboutSlides.length;
        showAboutSlide(currentAboutSlide);
    }

    function prevAboutSlide() {
        currentAboutSlide = (currentAboutSlide - 1 + aboutSlides.length) % aboutSlides.length;
        showAboutSlide(currentAboutSlide);
    }

    function startAboutSlideShow() {
        clearInterval(aboutSlideInterval);
        aboutSlideInterval = setInterval(nextAboutSlide, 7000);
    }

    aboutNextBtn.addEventListener('click', () => {
        nextAboutSlide();
        startAboutSlideShow();
    });

    aboutPrevBtn.addEventListener('click', () => {
        prevAboutSlide();
        startAboutSlideShow();
    });

    showAboutSlide(currentAboutSlide);
    startAboutSlideShow();


    // --- LÓGICA DAS ANIMAÇÕES DE SCROLL REVEAL ---
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });
    revealElements.forEach(el => revealObserver.observe(el));


    // --- LÓGICA DAS NOTAS MUSICAIS VOANDO (COLORIDAS E MAIORES) ---
    const notesContainer = document.getElementById('music-notes-container');
    const noteTypes = ['♫', '♩', '♪', '♬']; 
    const noteColors = ['var(--rosa)', 'var(--azul-cyan)', 'var(--amarelo)', 'var(--roxo)'];

    function createNote() {
        const note = document.createElement('span');
        note.classList.add('music-note');
        note.innerHTML = noteTypes[Math.floor(Math.random() * noteTypes.length)];
        
        note.style.color = noteColors[Math.floor(Math.random() * noteColors.length)];
        note.style.left = `${Math.random() * 100}vw`;
        note.style.animationDuration = `${Math.random() * 10 + 15}s`;
        note.style.fontSize = `${Math.random() * 1.8 + 0.7}rem`;
        note.style.opacity = Math.random() * 0.6 + 0.2;

        notesContainer.appendChild(note);

        setTimeout(() => {
            note.remove();
        }, 25000);
    }
    setInterval(createNote, 1200);

});