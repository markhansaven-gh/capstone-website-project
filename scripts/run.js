// -----------------------------------------------------

// Init content pages
import { welcomePage } from "./pages/page0_welcome.js";
import { globalFinancePage } from "./pages/page1_globalfinance.js";
import { manufacturingAndTradePage } from "./pages/page2_manufacturingandtrade.js";
import { technologyAndSemiconductorsPage } from "./pages/page3_technologyandsemiconductors.js";
import { aboutThisWebsitePage } from "./pages/page4_aboutthiswebsite.js";
import { creationLogPage } from "./pages/page5_creationlog.js";
import { readoutContentPage } from "./readoutpage.js";
import { initializeMobileNav } from "./mobile_nav.js";

// Init data
let currentContentPage  = 0;
const contentPages      = [];

// Set up data
contentPages.push(welcomePage);
contentPages.push(globalFinancePage);
contentPages.push(manufacturingAndTradePage);
contentPages.push(technologyAndSemiconductorsPage);
contentPages.push(aboutThisWebsitePage);
contentPages.push(creationLogPage);

// Set up the hamburger navigation for narrow viewport widths.
initializeMobileNav();

// Readout page zero
readoutContentPage(contentPages[currentContentPage]);

// Get Nav Links
const navLinks = document.querySelectorAll("#nav-list a");

// Set up each navigation link.
navLinks.forEach(function(navLink) {
    navLink.addEventListener("click", function(event) {
        event.preventDefault();

        const selectedPageIndex = Number(event.currentTarget.dataset.pageIndex);

        // Do not try to read out a page that has not been added yet.
        if (!contentPages[selectedPageIndex]) {
            console.warn(`Content page ${selectedPageIndex} has not been added yet.`);
            return;
        }

        currentContentPage = selectedPageIndex;
        readoutContentPage(contentPages[currentContentPage]);
    });
});
