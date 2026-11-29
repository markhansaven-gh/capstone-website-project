

// As I was running out of time, and with the scaffolding completed
    // for the webpage, I've had agentic AI implement this 
    // hamburger menu for mobile sot hat the links will show. 
    // I am checking it now... Nov 29th, 118AM...


// Set up the hamburger navigation used at narrow viewport widths.
export function initializeMobileNav() {

    // Get the button, navigation list, and individual navigation links.
    const hamburgerButton = document.getElementById("hamburger-menu-button");
    const navList = document.getElementById("nav-list");
    const navLinks = navList.querySelectorAll("a");

    // This function keeps the visible menu and its accessibility
    // information synchronized whenever the menu opens or closes.
    function setMenuOpen(isOpen) {
        navList.classList.toggle("mobile-nav-open", isOpen);
        hamburgerButton.setAttribute("aria-expanded", String(isOpen));
        hamburgerButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    }

    // Clicking the hamburger button switches between open and closed.
    hamburgerButton.addEventListener("click", function() {
        const menuIsOpen = hamburgerButton.getAttribute("aria-expanded") === "true";
        setMenuOpen(!menuIsOpen);
    });

    // Close the mobile menu after the user chooses one of its pages.
    navLinks.forEach(function(navLink) {
        navLink.addEventListener("click", function() {
            setMenuOpen(false);
        });
    });

    // Close the menu if the user clicks somewhere outside the navbar.
    document.addEventListener("click", function(event) {
        const nav = document.getElementById("nav");

        if (!nav.contains(event.target)) {
            setMenuOpen(false);
        }
    });

    // Escape is the standard keyboard command for closing an open menu.
    document.addEventListener("keydown", function(event) {
        if (
            event.key === "Escape" &&
            hamburgerButton.getAttribute("aria-expanded") === "true"
        ) {
            setMenuOpen(false);
            hamburgerButton.focus();
        }
    });

    // Reset the mobile menu when the viewport returns to the wider layout.
    const narrowWidth = window.matchMedia("(max-width: 48em)");

    narrowWidth.addEventListener("change", function(event) {
        if (!event.matches) {
            setMenuOpen(false);
        }
    });
}
