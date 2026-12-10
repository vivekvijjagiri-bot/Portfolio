

window.addEventListener("load", () => {

    setTimeout(() => {

        const loader =
            document.querySelector(".loader");

        loader.classList.add("hide");

    }, 700);

});



/* ================= THEME ================= */

const themeBtn =
    document.getElementById("themeBtn");


let purpleTheme = false;


themeBtn.addEventListener("click", () => {

    purpleTheme = !purpleTheme;


    if (purpleTheme) {

        /* Neon Purple */

        document.documentElement.style.setProperty(
            "--accent",
            "#a855f7"
        );


        document.documentElement.style.setProperty(
            "--accent-soft",
            "rgba(168,85,247,.12)"
        );


        document.documentElement.style.setProperty(
            "--accent-border",
            "rgba(168,85,247,.35)"
        );


        themeBtn.textContent =
            "◆";


        themeBtn.title =
            "Switch to Electric Cyan";


    } else {

        /* Electric Cyan */

        document.documentElement.style.setProperty(
            "--accent",
            "#00e5ff"
        );


        document.documentElement.style.setProperty(
            "--accent-soft",
            "rgba(0,229,255,.12)"
        );


        document.documentElement.style.setProperty(
            "--accent-border",
            "rgba(0,229,255,.35)"
        );


        themeBtn.textContent =
            "◉";


        themeBtn.title =
            "Switch to Neon Purple";

    }

});



/* ================= MOBILE MENU ================= */

const menuBtn =
    document.getElementById("menuBtn");


const navbar =
    document.querySelector(".navbar");


menuBtn.addEventListener("click", () => {

    navbar.classList.toggle("open");


    if (
        navbar.classList.contains("open")
    ) {

        menuBtn.textContent =
            "✕";

    } else {

        menuBtn.textContent =
            "☰";

    }

});



/* ================= CLOSE MOBILE MENU ================= */

document
    .querySelectorAll("nav a")
    .forEach(link => {

        link.addEventListener("click", () => {

            navbar.classList.remove("open");

            menuBtn.textContent =
                "☰";

        });

    });



/* ================= SCROLL REVEAL ================= */

const revealElements =
    document.querySelectorAll(".reveal");


const observer =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (
                    entry.isIntersecting
                ) {

                    entry.target
                        .classList
                        .add("visible");


                    observer.unobserve(
                        entry.target
                    );

                }

            });

        },

        {
            threshold: 0.15
        }

    );


revealElements.forEach(element => {

    observer.observe(element);

});



/* ================= ACTIVE NAVIGATION ================= */

const sections =
    document.querySelectorAll(
        "section[id]"
    );


const navLinks =
    document.querySelectorAll(
        "nav a"
    );


window.addEventListener(
    "scroll",
    () => {

        let current = "";


        sections.forEach(section => {

            const sectionTop =
                section.offsetTop - 180;


            const sectionHeight =
                section.offsetHeight;


            if (
                window.scrollY >= sectionTop &&
                window.scrollY <
                sectionTop + sectionHeight
            ) {

                current =
                    section.getAttribute(
                        "id"
                    );

            }

        });


        navLinks.forEach(link => {

            link.classList.remove(
                "active"
            );


            if (
                link.getAttribute("href") ===
                "#" + current
            ) {

                link.classList.add(
                    "active"
                );

            }

        });

    }
);



/* ================= BUTTON PRESS ================= */

document
    .querySelectorAll(
        ".primary-btn, .secondary-btn"
    )
    .forEach(button => {


        button.addEventListener(
            "mousedown",
            () => {

                button.style.transform =
                    "scale(.97)";

            }
        );


        button.addEventListener(
            "mouseup",
            () => {

                button.style.transform =
                    "";

            }
        );


        button.addEventListener(
            "mouseleave",
            () => {

                button.style.transform =
                    "";

            }
        );

    });



/* ================= PROJECT HOVER ================= */

document
    .querySelectorAll(".project-card")
    .forEach(card => {


        card.addEventListener(
            "mouseenter",
            () => {

                card.style.transition =
                    "transform .4s ease, box-shadow .4s ease";

            }
        );

    });