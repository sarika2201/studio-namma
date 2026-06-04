// ========================================
// MENU TOGGLE
// ========================================

const menuBtn = document.querySelector(".menu-p");
const overlay = document.querySelector(".overlay");

let menuOpen = false;

menuBtn.addEventListener("click", () => {

    menuOpen = !menuOpen;

    if (menuOpen) {
        overlay.style.top = "0%";
        menuBtn.textContent = "CLOSE";
        document.body.classList.add("menu-open");
    } else {
        overlay.style.top = "-120%";
        menuBtn.textContent = "MENU";
        document.body.classList.remove("menu-open");
    }

});


// ========================================
// VIDEO FOLLOW CURSOR
// ========================================

const videoContainer = document.querySelector(".video-container");

document.addEventListener("mousemove", (e) => {

    videoContainer.style.left = e.clientX + "px";
    videoContainer.style.top = e.clientY + "px";
    videoContainer.style.transform = "translate(-50%, -50%)";

});


// ========================================
// DARK MODE
// ========================================

const themeBtn = document.getElementById("theme-toggle");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "LIGHT MODE";
    } else {
        themeBtn.textContent = "DARK MODE";
    }

});


// ========================================
// LET'S TALK OVERLAY
// ========================================

const talkBtn = document.querySelector(".talk-btn");
const talkOverlay = document.querySelector(".talk-overlay");
const talkClose = document.querySelector(".talk-close");

talkBtn.addEventListener("click", () => {

    talkOverlay.style.top = "0%";

    setTimeout(() => {
        talkOverlay.classList.add("active");
    }, 200);

});

talkClose.addEventListener("click", () => {

    talkOverlay.classList.remove("active");

    setTimeout(() => {
        talkOverlay.style.top = "-120%";
    }, 300);

});


// ========================================
// PROJECT BOX HOVER
// ========================================

const boxes = document.querySelectorAll(".box");

boxes.forEach((box) => {

    box.addEventListener("mouseenter", () => {
        videoContainer.style.opacity = "1";
    });

    box.addEventListener("mouseleave", () => {
        videoContainer.style.opacity = "0";
    });

});


// ========================================
// FLOATING IMAGE FUNCTIONS
// ========================================




const detailWord = document.querySelector(".details");
const playgroundWord = document.querySelector(".playground");

const detailImages =
document.querySelectorAll(".details-images img");

const playgroundImages =
document.querySelectorAll(".playground-images img");

let imageTimeouts = [];

function showImages(images, e) {

    const rotations = [-12, 0, 12];

    images.forEach((img, index) => {

        const timeout = setTimeout(() => {

            img.style.opacity = "1";

            img.style.left =
                e.clientX + (index * 40) + "px";

            img.style.top =
                e.clientY + (index * 40) + "px";

            img.style.transform =
                `translate(-50%, -50%) rotate(${rotations[index]}deg)`;

        }, index * 400); // slower appearance

        imageTimeouts.push(timeout);

    });

}

function hideImages(images) {

    imageTimeouts.forEach(timeout => clearTimeout(timeout));
    imageTimeouts = [];

    images.forEach(img => {
        img.style.opacity = "0";
    });

}

detailWord.addEventListener("mouseenter",(e)=>{

    showImages(detailImages,e);

});

detailWord.addEventListener("mouseleave",()=>{

    hideImages(detailImages);

});

playgroundWord.addEventListener("mouseenter",(e)=>{

    showImages(playgroundImages,e);

});

playgroundWord.addEventListener("mouseleave",()=>{

    hideImages(playgroundImages);

});

const projectBoxes =
document.querySelectorAll(".project-box");

const hoverPreview =
document.querySelector(".hover-preview");

const hoverImg =
document.querySelector(".hover-preview img");

projectBoxes.forEach(box => {

    box.addEventListener("mouseenter", () => {

        hoverImg.src =
        box.getAttribute("data-image");

        hoverPreview.style.opacity = "1";

    });

    box.addEventListener("mousemove", (e) => {

        hoverPreview.style.left =
        e.clientX + 40 + "px";

        hoverPreview.style.top =
        e.clientY + 40 + "px";

        const rotation =
            Math.sin(Date.now() / 200) * 5;

        hoverPreview.style.transform =
            `translate(-50%, -50%) rotate(${rotation}deg)`;

    });

    box.addEventListener("mouseleave", () => {

        hoverPreview.style.opacity = "0";

    });

});

const playgroundTitle =
document.getElementById("playground-title");

const portfolioTag =
document.querySelector(".portfolio-tag");

playgroundTitle.addEventListener("mouseenter", () => {

    portfolioTag.style.opacity = "1";

    portfolioTag.style.transform =
    "rotate(-6deg) scale(1)";

});

playgroundTitle.addEventListener("mouseleave", () => {

    portfolioTag.style.opacity = "0";

    portfolioTag.style.transform =
    "rotate(-6deg) scale(.8)";

});