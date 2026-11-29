import { ContentBlock } from "../models/ContentBlock.js";
import { ContentPage } from "../models/ContentPage.js";

// Page 1 - Global Finance

const globalFinancePage_contentBlockOne = new ContentBlock(
    ContentBlock.contentBlockType.ImageToRight,
    `The content for this page will continue covering the topic of global trade and interdependence,
    with a particular focus on the financial relationships that exist between Eastern and Western countries.`,
    "assets/images/images-content/financial-crisis-map.png",
    "Map illustrating the global effects of the 2008 financial crisis"
);

const globalFinancePage_contentBlockTwo = new ContentBlock(
    ContentBlock.contentBlockType.Default,
    `The financial crisis of 2008 demonstrated how economic problems originating within one country
    could have consequences throughout the rest of the world. It also demonstrated the extent to which
    governments and businesses had become dependent upon international economic activity.`
);

const globalFinancePage_contentBlockThree = new ContentBlock(
    ContentBlock.contentBlockType.Default,
    `For this section, I'll examine the financial relationship between Western and Eastern countries,
    like the United States and China. I'll review a few subjects of interest to the topic like
    international investment, government debt and how consumer spending plays a role in
    the interdependence between their economies.`
);

export const globalFinancePage = new ContentPage(
    "Global Finance",
    [
        globalFinancePage_contentBlockOne,
        globalFinancePage_contentBlockTwo,
        globalFinancePage_contentBlockThree
    ]
);
