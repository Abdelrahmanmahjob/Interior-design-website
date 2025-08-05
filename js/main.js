const header = document.querySelector("header")
const menuBar = document.querySelector(".menu-bar")
const nav = document.querySelector("nav")
const navLinks = document.querySelectorAll(".nav-links li")
const countersContainer=document.querySelector('.counts')

window.addEventListener("scroll" , () => {
    window.scrollY > 0 ? header.classList.add("glass-effect") : header.classList.remove("glass-effect")
})

menuBar.addEventListener("click", () => {
    nav.classList.toggle("open")
})

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("open")
    })
})

const startCounterAnimation = (element) => {
    const target = Number(element.dataset.number);
    let current = 0;

    const intervalTime = 3;

    const increment = target / (1500 / intervalTime);

    const counterInterval = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(counterInterval);
        } else {
            element.textContent = Math.ceil(current);
        }
    }, intervalTime);
};



const numberElements = document.querySelectorAll('[data-number]');
let animationHasRun = false;

const observer = new IntersectionObserver((entries) => {
    const entry = entries[0];
    if (entry.isIntersecting && !animationHasRun) {
        animationHasRun = true;
        numberElements.forEach(element => {
            startCounterAnimation(element);
        });
        observer.unobserve(entry.target);
    }
}, {
    threshold: 1
});

if (countersContainer) {
    observer.observe(countersContainer);
}
