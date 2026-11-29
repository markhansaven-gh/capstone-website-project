import { ContentBlock } from "./ContentBlock.js";

export class ContentPage {

    title;
    contentBlocks;

    constructor(title, contentBlocks) {
        this.validateTitle(title);
        this.validateContentBlocks(contentBlocks);

        this.title = title;
        this.contentBlocks = contentBlocks;
    }

    // - - - - - - - - - - - - - - - 

    //          = ^ . ^ = 

    // - - - - - - - - - - - - - - - 

    validateTitle(title) {
        if (typeof title !== "string") {
            throw new Error("ContentPage title must be a string!");
        }

        if (title.length < 1) {
            throw new Error("ContentPage title cannot be empty!");
        }
    }

    validateContentBlocks(contentBlocks) {
        if (!Array.isArray(contentBlocks)) {
            throw new Error("contentBlocks must be an array!");
        }

        if (contentBlocks.length < 1) {
            throw new Error("ContentPage must contain at least one ContentBlock!");
        }

        for (let contentBlock of contentBlocks) {
            if (!(contentBlock instanceof ContentBlock)) {
                throw new Error(
                    "Every item in contentBlocks must be a ContentBlock!"
                );
            }
        }
    }

}