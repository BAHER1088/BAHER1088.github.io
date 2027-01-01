# Baher Hossam · Portfolio

Open [index.html](index.html) in a browser to preview the portfolio. The page includes its own fonts, images, videos and CV. It runs without a build step.

## Publish

GitHub Pages publishes the root of `main` at [baher1088.github.io](https://baher1088.github.io/). Push changes to `index.html` on that branch to update the live site. The Pages build uses [`_config.yml`](_config.yml) to exclude this guide and the media tool.

For a different static host, upload **only `index.html`**. Keep the filename lowercase. The page works at a domain root or in a subfolder.

The CV, phone number and email are public. The hosted contact form sends messages through [EmailJS](https://www.emailjs.com/docs/rest-api/send/). Opening the file directly on your computer creates an email draft instead.

## Contact form

The page sends a JSON request to EmailJS without leaving the portfolio. It clears the fields after EmailJS accepts the message. If the request fails, the visitor can retry or open a prefilled draft in their mail app. The browser console includes the delivery error for troubleshooting.

- Edit `emailSettings` under `SITE SETTINGS` to change the service, template or public key. Keep private keys and passwords out of the page.
- Set **To Email** directly in the [Portfolio Contact template](https://dashboard.emailjs.com/admin/templates/erbujmg/content). Keep the visible address and `mailto:` link in sync with that inbox. Use the connected service's default sender.
- Set **Reply To** to `{{from_email}}` so replies go to the visitor. The template also receives `from_name`, `subject` and `message`.
- If the EmailJS account limits allowed origins, include `https://baher1088.github.io`. After configuration changes, send one test from the published page and check the intended inbox.

## Customize

Search for these comments in `index.html`. Keep the HTML IDs in place so the navigation and animations can find each section.

| Search for | What to change |
| --- | --- |
| `Portfolio editing guide` | Page title, search and sharing descriptions, author and favicon initials |
| `/* THEME` | Colors, spacing and header height |
| `HEADER` and `INTRO` | Logo, name, role, developer pass, city and social links |
| `ABOUT` and `EXPERIENCE` | Biography, skills, education and expandable roles |
| `CONTACT` | Visible email, mailto link, phone number and footer links |
| `// SITE SETTINGS` | EmailJS settings, clock time zone and slideshow speed |
| `// PROJECTS` | Project order, titles, summaries, technologies, GitHub repositories and screenshots |

To add a project, copy one object in the `projects` array. Give it a repository in `owner/repository` format and at least one screenshot. Each entry in `shots` pairs an embedded file key with a description, such as `['dashboard', 'Monthly sales dashboard']`. The scroll distance and counter update automatically. The `data-project` link in Experience uses zero-based positions, so the fifth project is `4`.

## Change a file

The optional [media tool](tools/media.mjs) uses Node.js 18 or newer and has no package dependencies. Run it from this folder. Save a backup or commit your changes before using `set`, which updates `index.html` in place.

```sh
node tools/media.mjs list
node tools/media.mjs get aboutPortrait original.webp
node tools/media.mjs set aboutPortrait portrait.webp
node tools/media.mjs set cv resume.pdf
node tools/media.mjs set dashboard dashboard.png
```

`get` exports one file and refuses to overwrite an existing file. `set` replaces a key or adds a new screenshot. Match the file extension to its format. Use PNG, JPEG or WebP for images. If you change the CV filename, update both `download` attributes.

The hero uses the `studio` portrait, `silhouette` transparency mask, `landing` still and two MP4 clips. The `rewind` clip contains the frames of `dive` in reverse order. Keep the clips aligned in duration and framing. The current camera uses a 1180 × 784 frame with the laptop at x = 140–1148 and y = 71–682. See `layout()` and `cameraCurve` for adjustments.

## Before sharing changes

Check the forward and reverse transition, scroll through every project, open the gallery, expand a role and download the CV. Repeat on a phone. Keep original media and exported files outside the published folder. The three embedded font licenses are included in the page.
