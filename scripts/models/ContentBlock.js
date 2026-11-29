export class ContentBlock {


    // A ContentPage is made of up ContentBlocks. 
    // The ContentBlocks I have right now are: 
        // Default - Just a paragraph.
        // ImageToLeft and ImageToRight - a paragraph with an image to the left or right of it.
        // Screenshot - An image. 
        // Video - A video.

    // Data
    contentBlockType;   // Enum (Javascript object in javascript)
    paragraphText;      // String
    imageSrc;           // String
    imageAltText;       // String
    videoSrc;           // String
    videoDescription;   // String

    static contentBlockType = {
        Default:        "Default",
        ImageToLeft:    "ImageToLeft",
        ImageToRight:   "ImageToRight",
        Screenshot:     "Screenshot",
        Video:          "Video"
    };

    constructor(
        contentBlockType,
        paragraphText,
        imageSrc,
        imageAltText,
        videoSrc,
        videoDescription
    ) {
        this.validateContentBlockType(contentBlockType);
        this.validateParagraphText(paragraphText);
        this.validateImageSrc(contentBlockType, imageSrc);
        this.validateImageAltText(contentBlockType, imageAltText);
        this.validateVideoSrc(contentBlockType, videoSrc);
        this.validateVideoDescription(contentBlockType, videoDescription);

        this.contentBlockType   = contentBlockType;
        this.paragraphText      = paragraphText;
        this.imageSrc           = imageSrc;
        this.imageAltText       = imageAltText;
        this.videoSrc           = videoSrc;
        this.videoDescription   = videoDescription;
    }

    // - - - - - - - - - - - - - - - - - - - - - - - 
    //            V a l i d a t i o n
    //       Since we're using javascript, 
    //   it's important to have validation here, 
    //   it not being statically typed like 
    //   typescript.
    // - - - - - - - - - - - - - - - - - - - - - - - 

    validateContentBlockType(contentBlockType) {
        if (
            contentBlockType !== "Default" &&
            contentBlockType !== "ImageToLeft" &&
            contentBlockType !== "ImageToRight" &&
            contentBlockType !== "Screenshot" &&
            contentBlockType !== "Video"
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
            contentBlockType !== ContentBlock.contentBlockType.ImageToRight &&
            contentBlockType !== ContentBlock.contentBlockType.Screenshot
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
            contentBlockType !== ContentBlock.contentBlockType.ImageToRight &&
            contentBlockType !== ContentBlock.contentBlockType.Screenshot
        ) {
            return;
        }

        if (typeof imageAltText !== "string" || imageAltText.trim().length < 1) {
            throw new Error("Image content blocks must have imageAltText!");
        }
    }

    validateVideoSrc(contentBlockType, videoSrc) {
        if (contentBlockType !== ContentBlock.contentBlockType.Video) {
            return;
        }

        if (typeof videoSrc !== "string" || videoSrc.length < 1) {
            throw new Error("Video content blocks must have a videoSrc!");
        }

        if (!videoSrc.startsWith("assets/images/log/")) {
            throw new Error("videoSrc must begin with assets/images/log/!");
        }

        if (videoSrc.includes("../")) {
            throw new Error("videoSrc cannot leave the assets/images/log folder!");
        }

        if (!videoSrc.toLowerCase().endsWith(".mp4")) {
            throw new Error("videoSrc must point to an MP4 video!");
        }
    }

    validateVideoDescription(contentBlockType, videoDescription) {
        if (contentBlockType !== ContentBlock.contentBlockType.Video) {
            return;
        }

        if (
            typeof videoDescription !== "string" ||
            videoDescription.trim().length < 1
        ) {
            throw new Error("Video content blocks must have a videoDescription!");
        }
    }

}
