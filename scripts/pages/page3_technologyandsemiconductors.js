import { ContentBlock } from "../models/ContentBlock.js";
import { ContentPage } from "../models/ContentPage.js";

// Page 3 - Technology & Semiconductors

const technologyAndSemiconductorsPage_contentBlockOne = new ContentBlock(
    ContentBlock.contentBlockType.ImageToRight,
    `Semiconductors, materials that can control the flow of electricity,
    have found their way into being one of the most essential components
    within our modern society and economy. They're today used in nearly
    every area of modern technology: computers, automobiles, medical
    equipment, etc.`,
    "assets/images/images-content/semiconductor-wafer.jpg",
    "A semiconductor wafer used in the production of computer chips"
);

const technologyAndSemiconductorsPage_contentBlockTwo = new ContentBlock(
    ContentBlock.contentBlockType.Default,
    `As far as global interdependence is concerned, components of the
    technologies needed to manufacture semiconductors are produced in
    many different countries. For example, advanced photolithography
    machines are produced in the Netherlands, while many silicon wafers
    are produced in Japan.`
);

export const technologyAndSemiconductorsPage = new ContentPage(
    "Technology & Semiconductors",
    [
        technologyAndSemiconductorsPage_contentBlockOne,
        technologyAndSemiconductorsPage_contentBlockTwo
    ]
);
