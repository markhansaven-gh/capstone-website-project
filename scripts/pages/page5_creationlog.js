import { ContentBlock } from "../models/ContentBlock.js";
import { ContentPage } from "../models/ContentPage.js";

// Page 5 - Creation Log

const creationLogPage_contentBlockOne = new ContentBlock(
    ContentBlock.contentBlockType.Default,
    `Screenshots of the website at different stages of development, including the original static page, modular components, and completed responsive design.`
);

export const creationLogPage = new ContentPage(
    "Creation Log",
    [
        creationLogPage_contentBlockOne
    ]
);
