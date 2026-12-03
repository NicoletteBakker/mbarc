
/* =========================================================
   M-BARC - GLOBAL HEADER
   header.js
   Shared navigation for all website pages
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const menuToggle = document.getElementById("menu-toggle");
    const mainNav = document.getElementById("main-nav");

    // Stop if the page does not contain the navigation
    if (!menuToggle || !mainNav) {
        return;
    }

    const desktopBreakpoint = window.matchMedia("(min-width: 901px)");

    /* =====================================================
       OPEN MENU
       ===================================================== */

    function openMenu() {
        mainNav.classList.add("is-open");
        menuToggle.classList.add("active");

        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "Close menu");
    }


    /* =====================================================
       CLOSE MENU
       ===================================================== */

    function closeMenu() {
        mainNav.classList.remove("is-open");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open menu");
    }


    /* =====================================================
       TOGGLE MENU
       ===================================================== */

    menuToggle.addEventListener("click", () => {

        const isOpen = mainNav.classList.contains("is-open");

        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }

    });


    /* =====================================================
       CLOSE MENU WHEN CLICKING A NAVIGATION LINK
       ===================================================== */

    mainNav.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {
            closeMenu();
        });

    });


    /* =====================================================
       CLOSE MENU WITH ESCAPE KEY
       ===================================================== */

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeMenu();
        }

    });


    /* =====================================================
       CLOSE MENU WHEN CLICKING OUTSIDE
       ===================================================== */

    document.addEventListener("click", event => {

        const clickedInsideMenu = mainNav.contains(event.target);
        const clickedToggle = menuToggle.contains(event.target);

        if (
            mainNav.classList.contains("is-open") &&
            !clickedInsideMenu &&
            !clickedToggle
        ) {
            closeMenu();
        }

    });


    /* =====================================================
       RESET MENU WHEN RETURNING TO DESKTOP
       ===================================================== */

    function handleBreakpointChange(event) {

        if (event.matches) {
            closeMenu();
        }

    }

    desktopBreakpoint.addEventListener(
        "change",
        handleBreakpointChange
    );


    /* =====================================================
       INITIAL STATE
       ===================================================== */

    closeMenu();

});
