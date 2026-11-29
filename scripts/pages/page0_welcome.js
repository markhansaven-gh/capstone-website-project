import { ContentBlock } from "../models/ContentBlock.js";
import { ContentPage } from "../models/ContentPage.js";

// Page 0 - Welcome

const welcomePage_contentBlockOne = new ContentBlock(
    ContentBlock.contentBlockType.ImageToLeft,
    `Welcome to an informational website that covers the topic of global economic
    interdependence, with a particular focus on the relationship between Eastern
    and Western economies following the financial crisis of 2008. The purpose of
    this website is to examine how different countries have become increasingly
    dependent upon one another through international trade.`,           // Paragraph
    "assets/images/images-content/new-york-stock-exchange.jpg",         // Image Src
    "Map illustrating the global effects of the 2008 financial crisis"  // Image Alt Text
);

const welcomePage_contentBlockTwo = new ContentBlock(
    ContentBlock.contentBlockType.Default,
    `Although there are considerable political differences
    between countries such as the United States and China, their economies remain
    closely connected. The production of goods
    throughout the world often involves several different countries, each of which
    plays a different role in the process.` // Paragraph
);

const welcomePage_contentBlockThree = new ContentBlock(
    ContentBlock.contentBlockType.Default,
    `This page will demonstrate the skills that I've learned at HACC, by showing that
    I am able to create my own simple custom framework for a single-page website,
    whose content dynamically changes as the user navigates from one page to another.
    Rather than relying upon an existing JavaScript framework, this website will
    demonstrate how some of the underlying functionality of these frameworks can be
    recreated using HTML, CSS, and JavaScript.` // Paragraph
);

export const welcomePage = new ContentPage(
    "Welcome",
    [
        welcomePage_contentBlockOne,
        welcomePage_contentBlockTwo,
        welcomePage_contentBlockThree
    ]
);
