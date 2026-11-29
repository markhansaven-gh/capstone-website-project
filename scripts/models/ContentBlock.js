export class ContentBlock {

    contentBlockType;
    paragraphText;
    imageSrc;
    imageAltText;

    static contentBlockType = {
        Default: "Default",
        ImageToLeft: "ImageToLeft",
        ImageToRight: "ImageToRight"
    };

    constructor(contentBlockType, paragraphText, imageSrc, imageAltText) {
        this.validateContentBlockType(contentBlockType);
        this.validateParagraphText(paragraphText);
        this.validateImageSrc(contentBlockType, imageSrc);
        this.validateImageAltText(contentBlockType, imageAltText);

        this.contentBlockType   = contentBlockType;
        this.paragraphText      = paragraphText;
        this.imageSrc           = imageSrc;
        this.imageAltText       = imageAltText;
    }

    // - - - - - - - - - - - - - - - 

    //          = ^ . ^ = 

    // - - - - - - - - - - - - - - - 

    validateContentBlockType(contentBlockType) {
        if (
            contentBlockType !== "Default" &&
            contentBlockType !== "ImageToLeft" &&
            contentBlockType !== "ImageToRight"
        ) {
            throw new Error(
                `contentBlockType of ${contentBlockType} is invalid!`
            );
        }
    }

    validateParagraphText(paragraphText) {
        if (paragraphText.length < 1) {
            throw new Error("paragraphText cannot be empty!");
        }
    }

    validateImageSrc(contentBlockType, imageSrc) {
        if (
            contentBlockType !== ContentBlock.contentBlockType.ImageToLeft &&
            contentBlockType !== ContentBlock.contentBlockType.ImageToRight
        ) {
            return;
        }

        if (typeof imageSrc !== "string" || imageSrc.length < 1) {
            throw new Error("Image content blocks must have an imageSrc!");
        }

        if (!imageSrc.startsWith("assets/images/")) {
            throw new Error("imageSrc must begin with assets/images/!");
        }

        if (imageSrc.includes("../")) {
            throw new Error("imageSrc cannot leave the assets/images folder!");
        }

        if (imageSrc.lastIndexOf(".") < imageSrc.lastIndexOf("/")) {
            throw new Error("imageSrc must include an image file extension!");
        }
    }

    validateImageAltText(contentBlockType, imageAltText) {
        if (
            contentBlockType !== ContentBlock.contentBlockType.ImageToLeft &&
            contentBlockType !== ContentBlock.contentBlockType.ImageToRight
        ) {
            return;
        }

        if (typeof imageAltText !== "string" || imageAltText.trim().length < 1) {
            throw new Error("Image content blocks must have imageAltText!");
        }
    }

}
