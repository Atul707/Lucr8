/*=========================================================
                LUCR8 VENTURES
                MAIN.JS
                PART 1
=========================================================*/

"use strict";

/*=========================================================
DOM ELEMENTS
=========================================================*/

const header = document.querySelector(".header");
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");
const backToTop = document.getElementById("backToTop");

const navItems = document.querySelectorAll(".nav-links a");
const heroButtons = document.querySelectorAll(".hero-buttons a");



/*=========================================================
MOBILE MENU
=========================================================*/

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", () => {

        navLinks.classList.toggle("active");
        menuBtn.classList.toggle("active");

    });

}



/*=========================================================
CLOSE MENU AFTER CLICK
=========================================================*/

navItems.forEach(link => {

    link.addEventListener("click", () => {

        if (navLinks) {

            navLinks.classList.remove("active");

        }

        if (menuBtn) {

            menuBtn.classList.remove("active");

        }

    });

});



/*=========================================================
STICKY HEADER
=========================================================*/

window.addEventListener("scroll", () => {

    if (!header) return;

    if (window.scrollY > 80) {

        header.classList.add("sticky");

    } else {

        header.classList.remove("sticky");

    }

});



/*=========================================================
BACK TO TOP BUTTON
=========================================================*/

if (backToTop) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }

    });

    backToTop.addEventListener("click", () => {

        window.scrollTo({

            top: 0,
            behavior: "smooth"

        });

    });

}



/*=========================================================
SMOOTH SCROLL
=========================================================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        const target = document.querySelector(this.getAttribute("href"));

        if (!target) return;

        e.preventDefault();

        target.scrollIntoView({

            behavior: "smooth",
            block: "start"

        });

    });

});



/*=========================================================
HEADER SHADOW
=========================================================*/

window.addEventListener("scroll", () => {

    if (!header) return;

    if (window.scrollY > 20) {

        header.style.boxShadow =
            "0 10px 30px rgba(0,0,0,.08)";

    } else {

        header.style.boxShadow = "none";

    }

});



/*=========================================================
BUTTON RIPPLE EFFECT
=========================================================*/

document.querySelectorAll(".btn-primary, .btn-secondary")
.forEach(button => {

    button.addEventListener("click", function (e) {

        const ripple = document.createElement("span");

        const rect = this.getBoundingClientRect();

        const size = Math.max(rect.width, rect.height);

        ripple.style.width = size + "px";
        ripple.style.height = size + "px";

        ripple.style.left =
            e.clientX - rect.left - size / 2 + "px";

        ripple.style.top =
            e.clientY - rect.top - size / 2 + "px";

        ripple.classList.add("ripple");

        this.appendChild(ripple);

        setTimeout(() => {

            ripple.remove();

        }, 600);

    });

});



/*=========================================================
PREVENT EMPTY LINKS
=========================================================*/

document.querySelectorAll('a[href="#"]')
.forEach(link => {

    link.addEventListener("click", e => {

        e.preventDefault();

    });

});



/*=========================================================
PART 2 CONTINUES BELOW
=========================================================*/
/*=========================================================
                LUCR8 VENTURES
                MAIN.JS
                PART 2
=========================================================*/


/*=========================================================
SCROLL REVEAL ANIMATION
=========================================================*/

const revealElements = document.querySelectorAll(

    ".section-heading," +
    ".hero-content," +
    ".hero-image," +
    ".vision-card," +
    ".intro-content," +
    ".service-card," +
    ".focus-card," +
    ".stage-card," +
    ".criteria-card," +
    ".process-step," +
    ".support-grid div," +
    ".faq-card," +
    ".contact-service-card," +
    ".social-card," +
    ".insight-card," +
    ".story-card," +
    ".story-quote," +
    ".report-card," +
    ".write-card"

);

const revealObserver = new IntersectionObserver(

    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                revealObserver.unobserve(entry.target);

            }

        });

    },

    {

        threshold:0.15

    }

);

revealElements.forEach(element=>{

    element.classList.add("hidden");

    revealObserver.observe(element);

});



/*=========================================================
ACTIVE NAVIGATION
=========================================================*/

const sections=document.querySelectorAll("section");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const top=section.offsetTop-150;

        const height=section.offsetHeight;

        if(window.scrollY>=top){

            current=section.getAttribute("id");

        }

    });

    navItems.forEach(link=>{

        link.classList.remove("active");

        const href=link.getAttribute("href");

        if(!href) return;

        if(current && href.includes("#"+current)){

            link.classList.add("active");

        }

    });

});



/*=========================================================
HERO FADE IN
=========================================================*/

window.addEventListener("load",()=>{

    const hero=document.querySelector(".hero-content");

    const image=document.querySelector(".hero-image");

    if(hero){

        hero.classList.add("animate");

    }

    if(image){

        image.classList.add("animate");

    }

});



/*=========================================================
COUNT UP ANIMATION
Works for future statistics section
=========================================================*/

const counters=document.querySelectorAll("[data-count]");

const counterObserver=new IntersectionObserver(

(entries)=>{

    entries.forEach(entry=>{

        if(!entry.isIntersecting) return;

        const counter=entry.target;

        const target=Number(counter.dataset.count);

        let current=0;

        const increment=target/100;

        const timer=setInterval(()=>{

            current+=increment;

            if(current>=target){

                counter.innerText=target;

                clearInterval(timer);

            }

            else{

                counter.innerText=Math.floor(current);

            }

        },20);

        counterObserver.unobserve(counter);

    });

},

{

    threshold:.5

}

);

counters.forEach(counter=>{

    counterObserver.observe(counter);

});



/*=========================================================
IMAGE HOVER EFFECT
=========================================================*/

document.querySelectorAll(".hero-image-card").forEach(card=>{

    card.addEventListener("mousemove",(e)=>{

        const rect=card.getBoundingClientRect();

        const x=e.clientX-rect.left;

        const y=e.clientY-rect.top;

        card.style.transform=

        `perspective(1000px)
        rotateY(${(x-rect.width/2)/25}deg)
        rotateX(${-(y-rect.height/2)/25}deg)
        translateY(-10px)`;

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="";

    });

});



/*=========================================================
BUTTON HOVER LIFT
=========================================================*/

heroButtons.forEach(button=>{

    button.addEventListener("mouseenter",()=>{

        button.style.transform="translateY(-4px)";

    });

    button.addEventListener("mouseleave",()=>{

        button.style.transform="translateY(0)";

    });

});



/*=========================================================
LAZY LOAD IMAGES
=========================================================*/

const lazyImages=document.querySelectorAll("img[data-src]");

const lazyObserver=new IntersectionObserver(

(entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            const img=entry.target;

            img.src=img.dataset.src;

            img.removeAttribute("data-src");

            lazyObserver.unobserve(img);

        }

    });

}

);

lazyImages.forEach(img=>{

    lazyObserver.observe(img);

});



/*=========================================================
PAGE LOADER
=========================================================*/

window.addEventListener("load",()=>{

    const loader=document.querySelector(".loader");

    if(loader){

        loader.classList.add("fade-out");

        setTimeout(()=>{

            loader.remove();

        },600);

    }

});



/*=========================================================
PART 3 CONTINUES BELOW
=========================================================*/
/*=========================================================
                LUCR8 VENTURES
                MAIN.JS
                PART 3
                CONTACT FORM
=========================================================*/


/*=========================================================
CONTACT FORM
=========================================================*/

const contactForm = document.querySelector(".contact-form form");

if (contactForm) {

    const submitBtn = contactForm.querySelector("button");

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const fullName =
            contactForm.querySelector('input[type="text"]');

        const email =
            contactForm.querySelector('input[type="email"]');

        const phone =
            contactForm.querySelector('input[type="tel"]');

        const message =
            contactForm.querySelector("textarea");

        let valid = true;



        /*=========================================
        RESET
        =========================================*/

        clearErrors();



        /*=========================================
        NAME
        =========================================*/

        if (fullName.value.trim().length < 3) {

            showError(fullName, "Please enter your full name.");

            valid = false;

        }



        /*=========================================
        EMAIL
        =========================================*/

        if (!validateEmail(email.value.trim())) {

            showError(email, "Please enter a valid email address.");

            valid = false;

        }



        /*=========================================
        PHONE
        =========================================*/

        if (phone.value.trim().length < 10) {

            showError(phone, "Please enter a valid phone number.");

            valid = false;

        }



        /*=========================================
        MESSAGE
        =========================================*/

        if (message.value.trim().length < 20) {

            showError(message,

                "Message should contain at least 20 characters."

            );

            valid = false;

        }



        /*=========================================
        STOP
        =========================================*/

        if (!valid) return;



        /*=========================================
        BUTTON LOADING
        =========================================*/

        const originalText = submitBtn.innerHTML;

        submitBtn.disabled = true;

        submitBtn.innerHTML =

            '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';



        setTimeout(() => {

            submitBtn.innerHTML =

                '<i class="fa-solid fa-circle-check"></i> Message Sent';

            submitBtn.style.background = "#1aa34a";



            showSuccess(

                "Thank you! Your message has been sent successfully."

            );



            contactForm.reset();



            setTimeout(() => {

                submitBtn.disabled = false;

                submitBtn.innerHTML = originalText;

                submitBtn.style.background = "";

            }, 3000);



        }, 1800);

    });

}



/*=========================================================
EMAIL VALIDATION
=========================================================*/

function validateEmail(email) {

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

}



/*=========================================================
SHOW ERROR
=========================================================*/

function showError(input, message) {

    input.style.borderColor = "#dc3545";

    input.style.background = "#fff5f5";



    const small = document.createElement("small");

    small.className = "error-message";

    small.style.color = "#dc3545";

    small.style.display = "block";

    small.style.marginTop = "8px";

    small.style.fontSize = "14px";

    small.innerText = message;



    input.parentElement.appendChild(small);

}



/*=========================================================
CLEAR ERRORS
=========================================================*/

function clearErrors() {

    document.querySelectorAll(".error-message")

        .forEach(error => error.remove());



    document

        .querySelectorAll(".contact-form input, .contact-form textarea")

        .forEach(input => {

            input.style.borderColor = "";

            input.style.background = "";

        });

}



/*=========================================================
SUCCESS MESSAGE
=========================================================*/

function showSuccess(message) {

    const success = document.createElement("div");

    success.className = "success-toast";



    success.innerHTML =

        '<i class="fa-solid fa-circle-check"></i> ' + message;



    success.style.position = "fixed";

    success.style.top = "30px";

    success.style.right = "30px";

    success.style.padding = "18px 28px";

    success.style.background = "#1aa34a";

    success.style.color = "#fff";

    success.style.borderRadius = "12px";

    success.style.zIndex = "9999";

    success.style.boxShadow =

        "0 15px 35px rgba(0,0,0,.2)";



    document.body.appendChild(success);



    setTimeout(() => {

        success.style.opacity = "0";

        success.style.transform = "translateY(-20px)";



        setTimeout(() => {

            success.remove();

        }, 500);

    }, 3500);

}



/*=========================================================
LIVE INPUT VALIDATION
=========================================================*/

document

.querySelectorAll(

".contact-form input, .contact-form textarea"

)

.forEach(input => {

    input.addEventListener("input", () => {

        input.style.borderColor = "";

        input.style.background = "";



        const error =

            input.parentElement.querySelector(".error-message");



        if (error) {

            error.remove();

        }

    });

});



/*=========================================================
PART 4 CONTINUES BELOW
=========================================================*/
/*=========================================================
                LUCR8 VENTURES
                MAIN.JS
                PART 4
                UTILITIES & INITIALIZATION
=========================================================*/


/*=========================================================
THROTTLE FUNCTION
=========================================================*/

function throttle(callback, delay = 100) {

    let waiting = false;

    return (...args) => {

        if (waiting) return;

        callback(...args);

        waiting = true;

        setTimeout(() => {

            waiting = false;

        }, delay);

    };

}



/*=========================================================
DEBOUNCE FUNCTION
=========================================================*/

function debounce(callback, delay = 300) {

    let timer;

    return (...args) => {

        clearTimeout(timer);

        timer = setTimeout(() => {

            callback(...args);

        }, delay);

    };

}



/*=========================================================
WINDOW RESIZE
=========================================================*/

window.addEventListener(

    "resize",

    debounce(() => {

        if (window.innerWidth > 992) {

            if (navLinks) {

                navLinks.classList.remove("active");

            }

            if (menuBtn) {

                menuBtn.classList.remove("active");

            }

        }

    })

);



/*=========================================================
ESC KEY CLOSE MENU
=========================================================*/

document.addEventListener("keydown", (e) => {

    if (e.key === "Escape") {

        navLinks?.classList.remove("active");

        menuBtn?.classList.remove("active");

    }

});



/*=========================================================
CLICK OUTSIDE MENU
=========================================================*/

document.addEventListener("click", (e) => {

    if (!navLinks || !menuBtn) return;

    const clickedMenu = navLinks.contains(e.target);

    const clickedButton = menuBtn.contains(e.target);

    if (!clickedMenu && !clickedButton) {

        navLinks.classList.remove("active");

        menuBtn.classList.remove("active");

    }

});



/*=========================================================
CURRENT YEAR
=========================================================*/

const year = document.getElementById("currentYear");

if (year) {

    year.textContent = new Date().getFullYear();

}



/*=========================================================
IMAGE FADE-IN
=========================================================*/

document.querySelectorAll("img").forEach(img => {

    if (img.complete) {

        img.classList.add("loaded");

    } else {

        img.addEventListener("load", () => {

            img.classList.add("loaded");

        });

    }

});



/*=========================================================
DISABLE BUTTON DOUBLE CLICK
=========================================================*/

document.querySelectorAll(".btn-primary").forEach(button => {

    button.addEventListener("click", () => {

        button.style.pointerEvents = "none";

        setTimeout(() => {

            button.style.pointerEvents = "auto";

        }, 800);

    });

});



/*=========================================================
PRELOAD HERO IMAGE
=========================================================*/

const heroImage = document.querySelector(".hero img");

if (heroImage && heroImage.dataset.src) {

    const preload = new Image();

    preload.src = heroImage.dataset.src;

}



/*=========================================================
PAGE READY
=========================================================*/

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

    console.log(

        "%cLucr8 Ventures Website Loaded Successfully",

        "color:#D4AF37;font-size:15px;font-weight:bold;"

    );

});



/*=========================================================
INITIALIZE
=========================================================*/

function initializeWebsite() {

    console.log("Initializing Lucr8 Ventures...");



    if (backToTop) {

        backToTop.style.transition = "0.3s ease";

    }



    document.querySelectorAll("button").forEach(button => {

        button.setAttribute("autocomplete", "off");

    });

}



initializeWebsite();



/*=========================================================
END OF FILE
=========================================================*/

console.log(

    "%cMain.js Ready",

    "color:#0B2C54;font-size:14px;font-weight:bold;"

);