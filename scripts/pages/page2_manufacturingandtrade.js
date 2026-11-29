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

const manufacturingAndTradePage_contentBlockThree = new ContentBlock(
    ContentBlock.contentBlockType.Default,
    `International shipping is what connects many of these stages together. Raw materials
    and unfinished components can cross national borders several times before the completed
    product reaches the store where it will finally be sold.`
);

const manufacturingAndTradePage_contentBlockFour = new ContentBlock(
    ContentBlock.contentBlockType.Default,
    `This arrangement can make production more efficient, but it also means that a disruption
    within one country can affect businesses elsewhere. A closed factory or delayed shipment
    can interrupt the work of companies that depend upon it in another part of the world.`
);

export const manufacturingAndTradePage = new ContentPage(
    "Manufacturing and Trade",
    [
        manufacturingAndTradePage_contentBlockOne,
        manufacturingAndTradePage_contentBlockTwo,
        manufacturingAndTradePage_contentBlockThree,
        manufacturingAndTradePage_contentBlockFour
    ]
);
