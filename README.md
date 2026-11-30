# Robot Heist website prototype

For a live preview while editing, open the project in VS Code, install the **Live Server** extension, and choose **Open with Live Server** from `index.html` (or select **Go Live** in the status bar). The browser refreshes when you save a file.

Alternatively, run `python3 -m http.server 8000` from the project folder and open `http://localhost:8000`; refresh the browser after saving changes. The site uses one shared layout and switches pages with the top navigation. Page content scrolls within its own panel when it is taller than the available space.


## Editing text

To update text or navigation labels, edit `content.js`. The project synopsis, character list, team list, page names, script paragraphs, concept captions, and placeholder messages are all stored there. Existing page entries include their Figma frame node IDs as a source reference; the Animatic and Final placeholders have no source frame yet.

Home page blog posts live in `blog.js`.

## Adding artwork

Put image files in this folder (or a subfolder such as `assets/`) and set the matching `src` and `alt` fields in `content.js`. For example:

```js
src: "assets/home-heist.png", alt: "Voxer and Linax during the robot heist"
```

- **Pitched Storyboard** images are listed in `frames` and shown one at a time.
- **Char/Enviro Concepts** art paths are on each concept entry.
- **Development** progress images, alt text, and descriptions are listed in the page's `images` array.
- **Precedents** holds the reference images and the source citation.
- **Animatic** and **Final** use the same page shell and can be updated by changing their `note` and `media` fields. The Animatic also supports a video set by `video.youtubeId`.

Empty image fields show labeled placeholders until you add the source images.
