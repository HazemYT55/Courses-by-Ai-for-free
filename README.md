# Courses-by-Ai-for-free
A free vids that you can watch it for free to upgrade your learning programming

**Courses By AI For Free** is a static learning hub for 100 programming languages. Browse and search the catalog, open a language, follow a six-lesson beginner outline, and save lessons or mark them complete. It is built for desktop browsers.

## What works
- Catalog of exactly 100 distinct programming languages with description, common uses, tags and related languages.
- Search by name, use or lesson topic, plus category filters and an empty state.
- Language pages and 600 lesson pages (6 per language). Lesson outlines adapt to the language family (for example, Prolog covers facts and rules, SQL covers queries).
- Saved languages and lessons, completed lessons, recently viewed, and a confirmed "clear all".
- Progress is stored only in your browser (localStorage). It does not sync between devices and is lost if you clear site data.

## Videos: honest status
- 6 lessons have a short video: Python, JavaScript, SQL, Prolog, C and Scratch ("What it is and where it is used"). These are silent automated text slideshows (no narration, no captions); the lesson page shows a transcript of the slide text. They are **not AI-generated**.
- Every other lesson shows a clear "No video available" state. No AI video generation or video hosting is connected.
- `video-source.js` is the integration point. Add a lesson id to `MANIFEST` with its video URL, an accurate `kind` label, and optional captions and transcript.
- Lesson text is generic per language family, not hand-written for each language.

## Run it
Open `index.html` in a browser, or serve the folder with any static server. Run `node run-tests.mjs` to check the catalog (100 unique languages, 6 lessons each).

## Catalog sources
Language names were checked against Wikipedia articles. GDScript is checked against the Godot engine article only.
