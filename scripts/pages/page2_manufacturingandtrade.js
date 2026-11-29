import { ContentBlock } from "../models/ContentBlock.js";
import { ContentPage } from "../models/ContentPage.js";

// Page 2 - Manufacturing and Trade

const manufacturingAndTradePage_contentBlockOne = new ContentBlock(
    ContentBlock.contentBlockType.ImageToLeft,
    `An important basic concept to understand on the topic of global interdependency,
    is that the production of goods within the modern world is rarely confined to
    a single country. A product that might be designed within the United States might
    contain materials originating from severel different countries. For example,
    components that were manufactured within Asia, or software developed by
    people working non-domestically to the United States.`,
    "assets/images/images-content/container-ship.jpg",
    "A container ship transporting goods through an international supply chain"
);

const manufacturingAndTradePage_contentBlockTwo = new ContentBlock(
    ContentBlock.contentBlockType.Default,
    `Briefly, we'll examine how international trade has created economic relationships
    between various countries.`
);

export const manufacturingAndTradePage = new ContentPage(
    "Manufacturing and Trade",
    [
        manufacturingAndTradePage_contentBlockOne,
        manufacturingAndTradePage_contentBlockTwo
    ]
);
