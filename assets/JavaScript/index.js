document.addEventListener("DOMContentLoaded", () => {
    const toggleBtn = document.getElementById("themeToggle");
    const body = document.body;
    const icon = toggleBtn.querySelector("i");

    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === "dark" || (!savedTheme && prefersDark)){
        body.classList.add("dark-mode");
        icon.classList.remove("bi-moon-fill");
        icon.classList.add("bi-sun-fill");
    }

    toggleBtn.addEventListener("click", () => {
        body.classList.toggle("dark-mode");

        const isDark = body.classList.contains("dark-mode");

        if (isDark) {
            icon.classList.remove("bi-moon-fill");
            icon.classList.add("bi-sun-fill");
            localStorage.setItem("theme", "dark");
        }else{
            icon.classList.remove("bi-sun-fill");
            icon.classList.add("bi-moon-fill");
            localStorage.setItem("theme", "light");
        }
    });
});



document.body.classList.add("loading");

window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    setTimeout(() => {
        loader.classList.add("hidden");
        document.body.classList.remove("loading");
    }, 800);
});

document.addEventListener("DOMContentLoaded", () => {
    const animatedElements = document.querySelectorAll("[data-animate]");

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
  });

  animatedElements.forEach(el => observer.observe(el));
});

const scrollBtn = document.querySelector(".scroll-top-btn");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300){
        scrollBtn.classList.add("show");
    }else{
        scrollBtn.classList.remove("show");
    }
});

const scrollLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    scrollLinks.forEach(link => {
        const section = document.querySelector(link.getAttribute('href'));
        if (
            section.offsetTop <= scrollY + 100 &&
            section.offsetTop + section.offsetHeight > scrollY + 100
        ) {
            scrollLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        }
    });
});

document.querySelector("form").addEventListener("submit", function(e) {
    e.preventDefault();
    if (this.checkValidity()) {
        const modal = new bootstrap.Modal(document.getElementById('thankYouModal'));
        modal.show();
        setTimeout(() => {
            modal.hide();
        }, 1000);

        this.reset();
    } else {
    this.reportValidity();
    }
});

const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
const navbarCollapse = document.getElementById('navbarContent');

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
            toggle: false
        });
        bsCollapse.hide();
    });
});

window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    document.getElementById("scrollProgress").style.width = scrolled + "%";
});

const newsletterForm = document.querySelector(".footer form");

if (newsletterForm){
    newsletterForm.addEventListener("submit", (e) => {
        e.preventDefault();

        if (newsletterForm.checkValidity()){
            const modal = new bootstrap.Modal(document.getElementById("newsletterModal"));
            modal.show();

            newsletterForm.reset();
        }else{
            newsletterForm.reportValidity();
        }
    });
}

const galleryModal = document.getElementById('galleryModal');
const modalImage = document.getElementById('modalImage');

galleryModal.addEventListener('show.bs.modal', function (event){
    const img = event.relatedTarget.getAttribute('data-img');
    modalImage.src = img;
});

let isZoomed = false;

modalImage.addEventListener('click', () => {
    isZoomed = !isZoomed;
    modalImage.style.transform = isZoomed ? 'scale(1.8)' : 'scale(1.05)';
    modalImage.style.cursor = isZoomed ? 'zoom-out' : 'zoom-in';
});
