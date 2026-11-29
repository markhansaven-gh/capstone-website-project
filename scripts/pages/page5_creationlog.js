import { ContentBlock } from "../models/ContentBlock.js";
import { ContentPage } from "../models/ContentPage.js";

// Page 5 - Creation Log

const creationLogPage_outline = new ContentBlock(
    ContentBlock.contentBlockType.Screenshot,
    `The very first thing we do, is in VS Code I'm creating two files, an index.html and
    a styles.css. In VS Code I can use a shortcut by simply typing '!' then presing spacebar.
    This gives us a very quicks simple scaffolding for the HMTL page.`,
    "assets/images/log/1_Outline.jpg",
    "The initial HTML outline open in Visual Studio Code"
);

const creationLogPage_blockingOut = new ContentBlock(
    ContentBlock.contentBlockType.Screenshot,
    `I can start to block out the design from here, before bringing any images
    or content into the website.

    The div with the id of 'page-content' will serve as the part of the website
    that changes on navigation, while the the footer, header, nav and banner
    divs won't change.`,
    "assets/images/log/2_BlockingOut.jpg",
    "The first blocked-out page layout with navigation and placeholder content"
);

const creationLogPage_repository = new ContentBlock(
    ContentBlock.contentBlockType.Screenshot,
    `Before moving forward further with this project, I'm creating a Github repository for the project, and I'm taking these steps to set up the Github:`,
    "assets/images/log/3_BeforeMoveFor.jpg",
    "The new capstone website repository displayed on GitHub"
);

const creationLogPage_blockColors = new ContentBlock(
    ContentBlock.contentBlockType.Screenshot,
    `At this stage, I added temporary colors to the major areas of the page. This made the
    navbar, banner, content area, and footer easy to identify while I worked on their layout.`,
    "assets/images/log/6_blockOutColors.jpg",
    "The early page layout separated with temporary block colors"
);

const creationLogPage_firstContent = new ContentBlock(
    ContentBlock.contentBlockType.Screenshot,
    `I continued working on the CSS and added the first version of the landing-page content.
    The banner image and written introduction were now in place, although the design was
    still using its temporary colors.`,
    "assets/images/log/7_furtherCSStouches_andAddFirstcontent.jpg",
    "The first landing-page content beneath the completed banner structure"
);

const creationLogPage_improvedCss = new ContentBlock(
    ContentBlock.contentBlockType.Screenshot,
    `The next CSS changes placed the stock-exchange image within the page and improved the
    spacing of the surrounding text. This brought the landing page closer to its final layout.`,
    "assets/images/log/8_furtherImprovingCSS.jpg",
    "The landing page after adding its first content image and improving the CSS"
);

const creationLogPage_underlineAnimation = new ContentBlock(
    ContentBlock.contentBlockType.Screenshot,
    `I then created the animated underline used when a visitor hovers over a navigation link.
    The effect was made with a CSS pseudo-element, a transform, and a transition.`,
    "assets/images/log/9_underlineAnimation.jpg",
    "The yellow navigation underline appearing beneath the Welcome link"
);

const creationLogPage_beforeColorScheme = new ContentBlock(
    ContentBlock.contentBlockType.Screenshot,
    `So now we're up until the point just before we implement a color scheme,
    and then we'll place the final touches on the landing page design.

    Up until this point, I have had very little use of AI. I have used the CSS
    skills and knowledge that I've learned throughout the two years I've spent
    making websites and small projects at HACC. Agentic AI did help me, though,
    to find and download the royalty free images that would be necessary
    for the project.

    I am going to implement the color scheme, then, without the use of AI.
    So these are the next steps, implement the color scheme as CSS variables
    into the HTML elements. Before I touch a lick of javascript, I want to
    make sure I have a final design down.`,
    "assets/images/log/10_beforeColorSchemeImplemented.jpg",
    "The completed page structure immediately before applying the final color scheme"
);

const creationLogPage_colorPalette = new ContentBlock(
    ContentBlock.contentBlockType.Screenshot,
    `I used Coolors.co to generate and compare colors for the website. The selected palette
    gave me a starting point for replacing the temporary block colors with CSS variables.`,
    "assets/images/log/11_coolorsDOTcoGeneratesColorPalette.jpg",
    "The Coolors color palette used while choosing the website's final colors"
);

const creationLogPage_videoTest = new ContentBlock(
    ContentBlock.contentBlockType.Video,
    `This short recording preserves a working version of the website from before the final
    color scheme was applied. It shows the page running in Firefox and captures the design
    at that point in development.`,
    undefined,
    undefined,
    "assets/images/log/11_beforeColorSchemeVideoTest.mp4",
    "Video test of the website before the final color scheme was implemented"
);

const creationLogPage_finishingTouches = new ContentBlock(
    ContentBlock.contentBlockType.Screenshot,
    `After choosing the palette, I applied the new colors and continued refining the layout.
    The temporary colors were gone, and the page was ready for its final design touches.`,
    "assets/images/log/12_basicDesignFinishingTouchesNext.jpg",
    "The landing page after its color scheme was applied"
);

const creationLogPage_desktopComplete = new ContentBlock(
    ContentBlock.contentBlockType.Screenshot,
    `At this point, the general desktop design was complete. The title, image, paragraphs,
    navigation, banner, colors, and footer were all arranged as a finished desktop page.`,
    "assets/images/log/13_generalDesignWebpageDesktopCompleted.jpg",
    "The completed general design of the website at desktop width"
);

const creationLogPage_finalDesktop = new ContentBlock(
    ContentBlock.contentBlockType.Screenshot,
    `The finished desktop version includes the modular content pages and the JavaScript used
    to switch between them. This screenshot shows the Global Finance page being read out by
    the completed custom framework.`,
    "assets/images/log/14_globalawarenesswebsite_final_desktop.jpg",
    "The final Global Finance page displayed at desktop width"
);

const creationLogPage_finalMobile = new ContentBlock(
    ContentBlock.contentBlockType.Screenshot,
    `The final responsive version rearranges the content for a narrow screen and replaces the
    desktop links with the hamburger menu. The same page data and readout system continue to
    work without creating a separate mobile website.`,
    "assets/images/log/14_globalawarenesswebsite_final_mobile.jpg",
    "The final Welcome page displayed at mobile width with its hamburger menu"
);

export const creationLogPage = new ContentPage(
    "Creation Log",
    [
        creationLogPage_outline,
        creationLogPage_blockingOut,
        creationLogPage_repository,
        creationLogPage_blockColors,
        creationLogPage_firstContent,
        creationLogPage_improvedCss,
        creationLogPage_underlineAnimation,
        creationLogPage_beforeColorScheme,
        creationLogPage_colorPalette,
        creationLogPage_videoTest,
        creationLogPage_finishingTouches,
        creationLogPage_desktopComplete,
        creationLogPage_finalDesktop,
        creationLogPage_finalMobile
    ]
);
