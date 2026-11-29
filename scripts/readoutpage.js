import { ContentBlock } from "./models/ContentBlock.js";

// ReadoutPage
export function readoutContentPage(contentPage) {

    // Get HTML elements
    const pageContent = document.getElementById('page-content');

    // Insert Content Page:

    // = will clear it here with the new title first...
    pageContent.innerHTML = `
            <div id="page-content-title">
                ${contentPage.title}
            </div>`;
            
    // Then readout the paragraphs...
    for (let x = 0; x < contentPage.contentBlocks.length; x++) { 

        const contentBlock = contentPage.contentBlocks[x];

        switch (contentBlock.contentBlockType) { 
            case ContentBlock.contentBlockType.Default:
                pageContent.innerHTML += `
                <p>
                    ${contentBlock.paragraphText}
                </p>
                `;
            break;
            case ContentBlock.contentBlockType.ImageToLeft:
                pageContent.innerHTML += `
                <div class="page-content-row image-left">
                    <div class="page-content-image-container">
                        <img
                            class="page-content-image"
                            src="${contentBlock.imageSrc}"
                            alt="${contentBlock.imageAltText}"
                        >
                    </div>

                    <p>
                        ${contentBlock.paragraphText}
                    </p>
                </div>
                `;
            break;
            case ContentBlock.contentBlockType.ImageToRight:
                pageContent.innerHTML += `
                <div class="page-content-row image-right">
                    <div class="page-content-image-container">
                        <img
                            class="page-content-image"
                            src="${contentBlock.imageSrc}"
                            alt="${contentBlock.imageAltText}"
                        >
                    </div>

                    <p>
                        ${contentBlock.paragraphText}
                    </p>
                </div>
                `;
            break;
        }


    }

}
