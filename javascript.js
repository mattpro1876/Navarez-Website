//nav  look good when hover
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('nav ul li a');


window.addEventListener('scroll', () => {

    let current = '';

    sections.forEach(section => {

        const sectionTop = section.offsetTop;

        const sectionHeight = section.clientHeight;


        if (window.scrollY >= (sectionTop - sectionHeight / 3)) {

            current = section.getAttribute('id');

        }

    });


    navLinks.forEach(link => {

        link.classList.remove('active');


        if (link.getAttribute('href') === `#${current}`) {

            link.classList.add('active');

        }

    });

});



// for picture in porfolio
function showTask1() {
    const image = document.getElementById("task1Image");
    const imageBase = window.location.pathname.includes("/html/") ? "../images/" : "images/";

    if (image.src.includes("images/quiz1F.jpg")) {
        image.src = `${imageBase}quiz2B.jpg`;
    }
    else {
        image.src = `${imageBase}quiz1F.jpg`;
    }
}

function showProject1() {
    const image = document.getElementById("project1Image");
    const imageBase = window.location.pathname.includes("/html/") ? "../images/" : "images/";

    if (image.src.includes("images/project1.jpg")) {
        image.src = `${imageBase}project1B.jpg`;
    }
    else {
        image.src = `${imageBase}project1.jpg`;
    }
}

function showProject2() {
    const image = document.getElementById("project2Image");
    const imageBase = window.location.pathname.includes("/html/") ? "../images/" : "images/";

    if (image.src.includes("images/project2A.jpg")) {
        image.src = `${imageBase}project2B.jpg`;
    }
    else {
        image.src = `${imageBase}project2A.jpg`;
    }
}


// for quizes pages
function openQuiz1() {
    window.location.href = "html/quiz1.html";
}
function openQuiz2() {
    window.location.href = "html/quiz2.html";
}
function openQuiz3() {
    window.location.href = "html/quiz3.html";
}
function openQuiz4() {
    window.location.href = "html/quiz4.html";
}
function openQuiz5() {
    window.location.href = "html/quiz5.html";
}
function openProject1() {
    window.location.href = "html/project1.html";
}
function openProject2() {
    window.location.href = "html/project2.html";
}
function openLongQuiz1() {
    window.location.href = "html/longQuiz1.html";
}
function openMidtermExam() {
    window.location.href = "html/midtermExam.html";
}
function openIndex(target = "portfolio") {
    const indexPath = window.location.pathname.includes("/html/") ? "../index.html" : "index.html";
    window.location.href = `${indexPath}#${target}`;
}

const colorwaysCard = document.querySelector(".colorways-portfolio");
const colorwaysStage = colorwaysCard?.querySelector(".colorways-stage");
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (colorwaysCard && colorwaysStage && finePointer.matches && !reducedMotion.matches) {
    colorwaysCard.addEventListener("pointermove", event => {
        const bounds = colorwaysCard.getBoundingClientRect();
        const horizontalPosition = (event.clientX - bounds.left) / bounds.width - 0.5;
        const verticalPosition = (event.clientY - bounds.top) / bounds.height - 0.5;

        colorwaysStage.style.setProperty(
            "--colorways-tilt-x",
            `${(-verticalPosition * 4).toFixed(2)}deg`
        );
        colorwaysStage.style.setProperty(
            "--colorways-tilt-y",
            `${(horizontalPosition * 4).toFixed(2)}deg`
        );
    });

    colorwaysCard.addEventListener("pointerleave", () => {
        colorwaysStage.style.setProperty("--colorways-tilt-x", "0deg");
        colorwaysStage.style.setProperty("--colorways-tilt-y", "0deg");
    });
}























/* Hover bubble functionality

document.addEventListener("DOMContentLoaded", () => {
    const hoverBubble = document.getElementById("hoverBubble");

    if (!hoverBubble) {
        console.error("hoverBubble was not found!");
        return;
    }

    const portfolioCards = document.querySelectorAll(
      ".portfolio, .portfolio-card, .image-page img"
);

    portfolioCards.forEach(card => {
        card.addEventListener("mouseenter", () => {
            hoverBubble.style.visibility = "visible";
            hoverBubble.style.opacity = "1";
        });

        card.addEventListener("mousemove", event => {
            hoverBubble.style.left = (event.clientX + 15) + "px";
            hoverBubble.style.top = (event.clientY + 15) + "px";
        });

        card.addEventListener("mouseleave", () => {
            hoverBubble.style.opacity = "0";
            hoverBubble.style.visibility = "hidden";
        });
    });
});

*/