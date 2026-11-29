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

const technologyAndSemiconductorsPage_contentBlockThree = new ContentBlock(
    ContentBlock.contentBlockType.Default,
    `The development of a single chip can also involve several stages performed in different
    places. A chip may be designed within the United States, manufactured in Taiwan, and then
    packaged or installed into an electronic product somewhere else.`
);

const technologyAndSemiconductorsPage_contentBlockFour = new ContentBlock(
    ContentBlock.contentBlockType.Default,
    `Because semiconductor factories are expensive and difficult to build, their production
    cannot be moved from one country to another quickly. This makes each part of the industry
    dependent upon the specialized knowledge and equipment available in other countries.`
);

export const technologyAndSemiconductorsPage = new ContentPage(
    "Technology & Semiconductors",
    [
        technologyAndSemiconductorsPage_contentBlockOne,
        technologyAndSemiconductorsPage_contentBlockTwo,
        technologyAndSemiconductorsPage_contentBlockThree,
        technologyAndSemiconductorsPage_contentBlockFour
    ]
);
