// -----------------------------------------------------

// Init content pages
import { welcomePage } from "./pages/page0_welcome.js";
import { readoutContentPage } from "./readoutpage.js";

// Init data
let currentContentPage  = 0;
const contentPages      = [];

// Set up data
contentPages.push(welcomePage);

// Readout page zero
readoutContentPage(contentPages[currentContentPage]);

// Get Nav Links
const navLinks = document.querySelectorAll("#nav-list a");

// Set up the Welcome navigation link.
navLinks[0].addEventListener("click", function(event) {
    event.preventDefault();

    currentContentPage = Number(event.currentTarget.dataset.pageIndex);
    readoutContentPage(contentPages[currentContentPage]);
});

// 
