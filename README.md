# Capstone Website Project

This is my final website project. It shows some of the skills that I learned at Harrisburg Area Community College.

## Description

The HACC Web Development and Programming degree program requires a Global Awareness Website.

My other final project uses ASP.NET Core and Angular. For this project I wanted to work without a front end framework. I used plain JavaScript with HTML and CSS.

## About the Project

The task list is in `TODO.md`. I used this file to plan the site. I also used it to track my work.

The site works on desktop screens. It also works at tablet widths. It works on mobile screens.

The project uses a custom color scheme. CSS variables store the colors.

The project has reusable `ContentPage` and `ContentBlock` models. These models support text and images. They also support screenshots and video.

Each page has its own JavaScript file. A shared renderer turns the page data into HTML. The page changes without a full reload.

The page sections fade in one at a time. The mobile menu can be used with a mouse or keyboard.

The Creation Log shows how the site changed during development. The GitHub repository also keeps the project history.

The main process is simple. Page data is stored in `ContentBlock` objects. The shared renderer turns those objects into HTML. The HTML is then shown on the page.
