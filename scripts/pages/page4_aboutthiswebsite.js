import { ContentBlock } from "../models/ContentBlock.js";
import { ContentPage } from "../models/ContentPage.js";

// Page 4 - About This Website

const aboutThisWebsitePage_contentBlockOne = new ContentBlock(
    ContentBlock.contentBlockType.Default,
    `This website was created as part of the capstone for the Web Development and Design
    program at Harrisburg Area Community College. Its purpose is to have another
    demonstration of the skills that I've developed throughout my time in pursuing
    my degree.`
);

const aboutThisWebsitePage_contentBlockTwo = new ContentBlock(
    ContentBlock.contentBlockType.Default,
    `Since, for my final project, I decided to use a front-end framework with ASP.NET Core
    on the backend and Microsoft SQL Server, for this project, I decided to use a vanilla
    approach—that is, JavaScript, CSS, and HTML. I've still attempted to create technically
    a single-page application or website, splitting the components to be modular so that when
    navbar links are clicked, the page content will change via a CSS animation.`
);

const aboutThisWebsitePage_contentBlockThree = new ContentBlock(
    ContentBlock.contentBlockType.Default,
    `For my use of Artificial Intelligence for this project, I made sure to use AI as a tool
    for assistance, though not to do the work for me or create the entire project for me.
    Rather than vibe coding it out, then, I've hand typed and written out all of the content
    that you're reading here, and I've made sure to do all of the scaffolding, and tried to
    code as much of the code that I knew myself, using AI to look up and find information on
    parts of development where I got stuck.`
);

export const aboutThisWebsitePage = new ContentPage(
    "About This Website",
    [
        aboutThisWebsitePage_contentBlockOne,
        aboutThisWebsitePage_contentBlockTwo,
        aboutThisWebsitePage_contentBlockThree
    ]
);
