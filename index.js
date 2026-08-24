/* =====================================================
   CAROUSEL JAVASCRIPT
===================================================== */

const carousel = document.getElementById("productCarousel");

const dots = document.querySelectorAll(".dot");

let currentSlide = 0;


/* MOVE CAROUSEL */

function moveSlide(direction) {

    const card =
        carousel.querySelector(".jewel-card");

    if (!card) return;

    const cardWidth =
        card.offsetWidth + 20;

    carousel.scrollBy({

        left: direction * cardWidth * 2,

        behavior: "smooth"

    });

}


/* TAB SWITCH */

function showCollection(index) {

    const tabs =
        document.querySelectorAll(".tab-btn");

    tabs.forEach((tab, i) => {

        tab.classList.toggle(
            "active",
            i === index
        );

    });

    /*
       Future me yaha PHP/MySQL se
       category-wise products load kar sakte ho.

       Example:

       New Arrivals
       Best Sellers
       Special Collection
       Wedding Edit
    */

    carousel.scrollTo({

        left: 0,

        behavior: "smooth"

    });

}


/* AUTO SLIDE */

let autoSlide =
    setInterval(() => {

        moveSlide(1);

    }, 4500);


/* STOP AUTO SLIDE ON HOVER */

carousel.addEventListener("mouseenter", () => {

    clearInterval(autoSlide);

});

carousel.addEventListener("mouseleave", () => {

    autoSlide = setInterval(() => {

        moveSlide(1);

    }, 4500);

});


/* =========================================================
   SCROLL REVEAL
========================================================= */

const categoryElements =
    document.querySelectorAll(
        ".category-card, .category-bottom"
    );


const categoryObserver =
    new IntersectionObserver(

        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "show"
                    );

                }

            });

        },

        {
            threshold: .15
        }

    );


categoryElements.forEach(element => {

    categoryObserver.observe(element);

});


/* =========================================================
   CATEGORY HOVER
   CSS handles the motion now; JS tilt was removed to avoid
   transform conflicts with scroll-reveal and hover states.
========================================================= */

/* =========================================================
   MOBILE TOUCH FEEL
========================================================= */

const categoryGrid =
    document.querySelector(
        ".category-grid"
    );

let startX = 0;

if (categoryGrid) categoryGrid.addEventListener(
    "touchstart",
    e => {

        startX =
            e.touches[0].clientX;

    },
    {
        passive: true
    }
);


if (categoryGrid) categoryGrid.addEventListener(
    "touchmove",
    e => {

        const currentX =
            e.touches[0].clientX;

        const difference =
            startX - currentX;

        if (categoryGrid) categoryGrid.scrollLeft +=
            difference * .08;

    },
    {
        passive: true
    }
);
/* =========================================================
   SIGNATURE SCROLL ANIMATION
========================================================= */

const signatureElements =
    document.querySelectorAll(
        ".reveal-left, .reveal-right"
    );


const signatureObserver =
    new IntersectionObserver(

        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "show"
                    );

                }

            });

        },

        {
            threshold: .2
        }

    );


signatureElements.forEach(element => {

    signatureObserver.observe(element);

});
const bridalSection =
    document.querySelector(
        ".abhar-bridal"
    );


const bridalObserver =
    new IntersectionObserver(

        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    bridalSection
                        .classList
                        .add("active");

                }

            });

        },

        {
            threshold: .25
        }

    );


if (bridalSection) bridalObserver.observe(bridalSection);
/* =========================================================
   SCROLL REVEAL
========================================================= */

const promiseElements =
    document.querySelectorAll(
        ".promise-reveal"
    );


const promiseObserver =
    new IntersectionObserver(

        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "show"
                    );

                }

            });

        },

        {
            threshold: .15
        }

    );


promiseElements.forEach(element => {

    promiseObserver.observe(element);

});


/* =========================================================
   NUMBER COUNTER
========================================================= */

const statNumbers =
    document.querySelectorAll(
        ".promise-stat strong"
    );


let counterStarted = false;


function startCounters() {

    if (counterStarted)
        return;

    counterStarted = true;


    statNumbers.forEach(number => {

        const target =
            parseInt(
                number.dataset.count
            );

        let current = 0;

        const increment =
            Math.max(
                1,
                Math.ceil(target / 80)
            );


        const counter =
            setInterval(() => {

                current += increment;

                if (current >= target) {

                    current = target;

                    clearInterval(counter);

                }

                number.innerText =
                    current.toLocaleString();

            }, 25);

    });

}


/* Counter observer */

const stats =
    document.querySelector(
        ".promise-stats"
    );


const statsObserver =
    new IntersectionObserver(

        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    startCounters();

                }

            });

        },

        {
            threshold: .5
        }

    );


if (stats) statsObserver.observe(stats);


/* =========================================================
   PROMISE CARD HOVER
   CSS handles the motion to keep cards stable.
========================================================= */

/* =========================================================
   TESTIMONIAL SLIDER
========================================================= */

const testimonialSlides =
    document.querySelectorAll(
        ".testimonial-slide"
    );

const testimonialDots =
    document.querySelectorAll(
        ".testimonial-dot"
    );

let testimonialIndex = 0;


/* Change slide */

function showTestimonial(index) {

    testimonialSlides.forEach(
        slide => {

            slide.classList.remove(
                "active"
            );

        }
    );


    testimonialDots.forEach(
        dot => {

            dot.classList.remove(
                "active"
            );

        }
    );


    testimonialSlides[index]
        .classList.add("active");

    testimonialDots[index]
        .classList.add("active");

}


/* Next / Previous */

function changeTestimonial(direction) {

    testimonialIndex += direction;


    if (
        testimonialIndex >=
        testimonialSlides.length
    ) {

        testimonialIndex = 0;

    }


    if (
        testimonialIndex < 0
    ) {

        testimonialIndex =
            testimonialSlides.length - 1;

    }


    showTestimonial(
        testimonialIndex
    );

}


/* Specific slide */

function goToTestimonial(index) {

    testimonialIndex = index;

    showTestimonial(
        testimonialIndex
    );

}


/* Auto slide */

setInterval(() => {

    changeTestimonial(1);

}, 5000);


/* =========================================================
   SCROLL REVEAL
========================================================= */

const testimonialHeading =
    document.querySelector(
        ".testimonial-heading"
    );


const testimonialObserver =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (
                    entry.isIntersecting
                ) {

                    entry.target
                        .classList
                        .add("show");

                }

            });

        },

        {
            threshold: .2
        }

    );


if (testimonialHeading) testimonialObserver.observe(testimonialHeading);

/* =========================================================
   STORY SCROLL REVEAL
========================================================= */

const storyElements =
    document.querySelectorAll(
        ".story-reveal-left, .story-reveal-right"
    );


const storyObserver =
    new IntersectionObserver(

        (entries) => {

            entries.forEach(entry => {

                if (
                    entry.isIntersecting
                ) {

                    entry.target
                        .classList
                        .add("show");

                }

            });

        },

        {
            threshold: .18
        }

    );


storyElements.forEach(element => {

    storyObserver.observe(element);

});
document.addEventListener("DOMContentLoaded", function () {

    /* =====================================================
       GALLERY DATA
    ===================================================== */

    const galleryItems =
        document.querySelectorAll(".gallery-item");

    const lightbox =
        document.getElementById("galleryLightbox");

    const lightboxImage =
        document.getElementById("lightboxImage");

    const lightboxCategory =
        document.getElementById("lightboxCategory");

    const lightboxTitle =
        document.getElementById("lightboxTitle");

    const closeBtn =
        document.getElementById("lightboxClose");

    const prevBtn =
        document.getElementById("lightboxPrev");

    const nextBtn =
        document.getElementById("lightboxNext");


    let currentIndex = 0;


    /* =====================================================
       OPEN GALLERY
    ===================================================== */

    function openGallery(index) {

        currentIndex = index;

        showImage();

        lightbox.classList.add("open");

        document.body.style.overflow = "hidden";
    }


    /* =====================================================
       SHOW IMAGE
    ===================================================== */

    function showImage() {

        const item =
            galleryItems[currentIndex];

        if (!item) return;


        const img =
            item.querySelector("img");


        const category =
            item.querySelector(
                ".gallery-overlay span"
            ).innerText;


        const title =
            item.querySelector(
                ".gallery-overlay h3"
            ).innerText;


        lightboxImage.classList.remove("loaded");


        lightboxImage.onload = function () {

            lightboxImage.classList.add("loaded");

        };


        lightboxImage.src = img.src;


        lightboxCategory.innerText =
            category;


        lightboxTitle.innerText =
            title;

    }


    /* =====================================================
       CLOSE
    ===================================================== */

    function closeGallery() {

        lightbox.classList.remove("open");

        document.body.style.overflow = "";

    }


    /* =====================================================
       NEXT
    ===================================================== */

    function nextImage() {

        currentIndex++;

        if (
            currentIndex >=
            galleryItems.length
        ) {

            currentIndex = 0;

        }

        showImage();

    }


    /* =====================================================
       PREVIOUS
    ===================================================== */

    function previousImage() {

        currentIndex--;

        if (currentIndex < 0) {

            currentIndex =
                galleryItems.length - 1;

        }

        showImage();

    }


    /* =====================================================
       CARD CLICK
    ===================================================== */

    galleryItems.forEach(
        function (item, index) {

            item.addEventListener(
                "click",
                function () {

                    openGallery(index);

                }
            );

        }
    );


    /* =====================================================
       BUTTON EVENTS
    ===================================================== */

    closeBtn.addEventListener(
        "click",
        closeGallery
    );


    nextBtn.addEventListener(
        "click",
        nextImage
    );


    prevBtn.addEventListener(
        "click",
        previousImage
    );


    /* =====================================================
       BACKGROUND CLICK
    ===================================================== */

    lightbox.addEventListener(
        "click",
        function (e) {

            if (
                e.target === lightbox
            ) {

                closeGallery();

            }

        }
    );


    /* =====================================================
       KEYBOARD
    ===================================================== */

    document.addEventListener(
        "keydown",
        function (e) {

            if (
                !lightbox.classList.contains(
                    "open"
                )
            ) return;


            if (e.key === "Escape") {

                closeGallery();

            }


            if (e.key === "ArrowRight") {

                nextImage();

            }


            if (e.key === "ArrowLeft") {

                previousImage();

            }

        }
    );


    /* =====================================================
       SCROLL REVEAL
    ===================================================== */

    const revealElements =
        document.querySelectorAll(
            ".gallery-reveal"
        );


    const observer =
        new IntersectionObserver(
            function (entries) {

                entries.forEach(
                    function (entry) {

                        if (
                            entry.isIntersecting
                        ) {

                            entry.target
                                .classList
                                .add("show");

                        }

                    }
                );

            },
            {
                threshold: 0.12
            }
        );


    revealElements.forEach(
        function (element) {

            observer.observe(element);

        }
    );

});

document.addEventListener("DOMContentLoaded", function () {

    /* =================================================
       SCROLL REVEAL
    ================================================= */

    const elements =
        document.querySelectorAll(
            ".appointment-reveal-left, .appointment-reveal-right"
        );


    const observer =
        new IntersectionObserver(
            function (entries) {

                entries.forEach(function (entry) {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target
                            .classList
                            .add("show");

                    }

                });

            },
            {
                threshold: 0.15
            }
        );


    elements.forEach(function (element) {

        observer.observe(element);

    });


    /* =================================================
       DATE - PREVENT OLD DATES
    ================================================= */

    const dateInput =
        document.getElementById("appDate");


    if (dateInput) {

        const today =
            new Date()
                .toISOString()
                .split("T")[0];

        dateInput.min = today;

    }


    /* =================================================
       PHONE NUMBER
    ================================================= */

    const phone =
        document.getElementById("appPhone");


    if (phone) {

        phone.addEventListener(
            "input",
            function () {

                this.value =
                    this.value
                    .replace(/\D/g, "")
                    .slice(0, 10);

            }
        );

    }


    /* =================================================
       WHATSAPP SUBMIT
    ================================================= */

    const form =
        document.getElementById(
            "appointmentForm"
        );


    if (form) {

        form.addEventListener(
            "submit",
            function (e) {

                e.preventDefault();


                const name =
                    document.getElementById(
                        "appName"
                    ).value.trim();


                const phone =
                    document.getElementById(
                        "appPhone"
                    ).value.trim();


                const interest =
                    document.getElementById(
                        "appInterest"
                    ).value;


                const date =
                    document.getElementById(
                        "appDate"
                    ).value;


                const message =
                    document.getElementById(
                        "appMessage"
                    ).value.trim();


                if (phone.length !== 10) {

                    alert(
                        "Please enter a valid 10 digit phone number."
                    );

                    return;

                }


                const text =
                    `Hello ABHAR Jewellers,%0A%0A` +

                    `I would like to book a jewellery consultation.%0A%0A` +

                    `Name: ${encodeURIComponent(name)}%0A` +

                    `Phone: ${encodeURIComponent(phone)}%0A` +

                    `Interested In: ${encodeURIComponent(interest)}%0A` +

                    `Preferred Date: ${encodeURIComponent(date)}%0A` +

                    `Message: ${encodeURIComponent(
                        message || "No additional message"
                    )}`;


                /*
                    CHANGE THIS NUMBER
                    TO YOUR ABHAR WHATSAPP NUMBER

                    Example:
                    
                */

                const whatsappNumber = window.ABHAR_WHATSAPP_NUMBER;


                window.open(
                    `https://wa.me/${whatsappNumber}?text=${text}`,
                    "_blank"
                );

            }
        );

    }

});

document.addEventListener("DOMContentLoaded", function () {

    const revealItems =
        document.querySelectorAll(
            ".contact-reveal, .contact-reveal-right"
        );


    const observer =
        new IntersectionObserver(
            function (entries) {

                entries.forEach(function (entry) {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target
                            .classList
                            .add("show");

                    }

                });

            },
            {
                threshold: 0.15
            }
        );


    revealItems.forEach(function (item) {

        observer.observe(item);

    });

});

/* =========================================================
   3D JEWELLERY SCROLL REVEAL
   Cards rise into the stage as the section enters the viewport.
   ========================================================= */
const motionCards = document.querySelectorAll('[data-motion-card]');
if (motionCards.length) {
  const motionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const delay = Array.from(motionCards).indexOf(entry.target) * 110;
        setTimeout(() => entry.target.classList.add('show'), delay);
      }
    });
  }, { threshold: 0.18 });
  motionCards.forEach(card => motionObserver.observe(card));
}
