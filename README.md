# Baher Hossam · Developer portfolio

[Visit the portfolio](https://baherhossam1.github.io/) · [Browse the projects](https://baherhossam1.github.io/#projects) · [Get in touch](https://baherhossam1.github.io/#contact)

A single HTML page takes visitors from a portrait to a gallery of five projects. Each entry pairs a short account of the work with screenshots and a link to the code. The rest of the page covers skills, teaching, education and contact options.

![Portfolio landing page with the developer introduction](docs/screenshots/01-introduction.webp)

## Explore the gallery

Use **Projects** to enter the gallery, then move between projects with the arrow controls. Open a preview to inspect the interface. The developer pass flips over to reveal a set of interactive badges.

![The EVE project with its technology list, preview and source link](docs/screenshots/02-projects.webp)

The [BTbank entry](https://github.com/baherHossam1/BTbank) pairs the ATM walkthrough with the original project credits in the repository.

![BTbank shown in the portfolio gallery](docs/screenshots/03-btbank.webp)

## Preview and edit

Open [index.html](index.html) directly, or serve the repository root with `python -m http.server 4200 --bind 127.0.0.1` and visit [localhost](http://127.0.0.1:4200). The page uses HTML, CSS and JavaScript without a build step. Fonts, images, transition clips and the public CV are embedded in the document.

- **Projects** — Edit the `projects` array. Each entry contains an `owner/repository` path and a list of media keys with descriptions. If you reorder the array, update numeric `data-project` links in the experience section.
- **Layout** — The theme variables control colors and spacing. Keep section IDs intact so keyboard navigation, scrolling and links to individual sections continue to work.
- **Media** — [The Node.js utility](tools/media.mjs) reads or replaces the embedded media. Use Node 18 or newer. The commands below list assets and export the portrait to a new local file.

```sh
node tools/media.mjs list
node tools/media.mjs get avatar portrait.jpg
```

Use `node tools/media.mjs set avatar portrait.jpg` to embed an updated portrait. Review the resulting page before committing. Embedded assets are public.

## Publish and check

GitHub Pages serves the root of `main`. [The Pages configuration](_config.yml) excludes the maintenance utility, README and preview directory. For standalone hosting, copy `index.html`.

Check the gallery on a desktop and a narrow viewport. Verify all five source links, the CV download and the contact section after updating media. The browser test exercised the project controls and previews without sending a message.

The hosted form uses [EmailJS](https://www.emailjs.com/docs/rest-api/send/). Its template receives `from_name`, `subject` and `message`. If the service restricts origins, allow `https://baherhossam1.github.io`. On a file URL, the page opens a mail draft instead. Keep private credentials out of client code.

Font notices remain in the HTML. Portfolio by [Baher Hossam](https://github.com/baherHossam1).
