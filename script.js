const navSidebar = document.querySelector(".nav-sidebar");
const sidebarToggle = document.querySelectorAll(".sidebar-toggle");

document.querySelectorAll(".has-submenu").forEach((elem) => {
    elem.addEventListener("click", function () {
        this.children[1].children[0].classList.toggle("submenu-open");
        this.classList.toggle("open-state")
    })
})

function iconsSwap() {
    sidebarToggle.forEach((elem) => {
        elem.classList.toggle("display-none");
    })
}

sidebarToggle.forEach((elem) => {
    elem.addEventListener("click", function () {
        navSidebar.classList.toggle("nav-sidebar-open");
        document.body.classList.toggle("no-scroll");
        document.querySelector(".dark-overlay").classList.toggle("display-none");
        iconsSwap();
    })
})

navSidebar.querySelectorAll("li").forEach((elem) => {
    const hasSubMenu = [...elem.children].some((child) => child.tagName === "DIV")
    if (!hasSubMenu) {
        elem.addEventListener("click", function () {
            navSidebar.classList.remove("nav-sidebar-open");
        })
    }
})


// footer copyright year update

const copyright = document.querySelector(".footer-bottom p");
const currentYear = new Date().getFullYear();
copyright.textContent = `© ${currentYear} 2021 InfoTaxSquare. All rights reserved.`;


// card hover effect svg

document.querySelectorAll(".card-hover").forEach((elem) => {
    elem.addEventListener("mouseover", function () {
        const svg = this.querySelector("svg");
        const svgClone = svg.cloneNode(true);
        svgClone.style.fill = "#397FE1";
        const encodedSvg = encodeURIComponent(svgClone.outerHTML).replace(/#/g, '%23');
        this.style.backgroundImage = `url("data:image/svg+xml,${encodedSvg}")`;
    })
    elem.addEventListener("mouseout", function () {
        this.style.backgroundImage = "none";
    })
})


// animation
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            const delayInMs = (parseFloat(entry.target.dataset.delay) || 0) * 1000;
            const durationInMs = 500;
            
            setTimeout(() => {
                entry.target.style.transition = '';
            }, delayInMs + durationInMs);
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.4
});

const animationElements = document.querySelectorAll('.animate-me');
animationElements.forEach((el) => {
    el.style.transition = `all 0.5s ease-in-out ${el.dataset.delay || 0}s`;
    observer.observe(el);
});