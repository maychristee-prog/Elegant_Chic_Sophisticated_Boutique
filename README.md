# Elegant Chic and Sophisticated Boutique

A four-page responsive website for a women's fashion boutique that sells clothing, handbags, shoes, and accessories. It is a student project for **Introduction to Web Development**.

**Author:** Christmene Cesaire

**Live site:** https://YOUR-USERNAME.github.io/elegant-chic-boutique/

## Pages

| File | Purpose |
|---|---|
| `index.html` | Home page with a welcome message, a responsive hero image, three feature cards, and a video section |
| `products.html` | Shop Collection page with four category cards: Clothing, Handbags, Shoes, and Accessories |
| `about.html` | Our Story page with the boutique's mission, values, and a figure with a caption |
| `contact.html` | Contact page with a validated form |
| `styles.css` | One shared stylesheet linked from all four pages |
| `script.js` | JavaScript for the Favorites feature and the contact form validation and saved draft |

## Design

**Colors (4):** ivory `#F8F5EF`, champagne gold `#C6A15B`, soft beige `#E8DDCC`, and charcoal `#2F2A26`.

Gold is used for borders, underlines, and the button background. All text is charcoal or ivory, because gold text on ivory is too low in contrast to read comfortably.

**Fonts (2):** Playfair Display for headings and Arial for body text, navigation, and form labels. Playfair Display loads from Google Fonts, with Georgia as a fallback.

**Layout:** The site is mobile-first. The base styles are written for phones, and two `min-width` media queries (600px and 960px) add columns and larger text. Flexbox controls the header, the navigation, and the card rows.

## JavaScript features (Touchstone 4)

- **Favorites (Shop Collection page):** Each category card gets a **Favorite** button. Clicking it saves or removes the category and updates the **My Favorites** list and count right away. Favorites are saved in `localStorage` and restored when the page is reloaded or revisited.
- **Contact form validation:** JavaScript checks the name, email, optional phone number, topic, and message. Invalid submissions are stopped, an error message appears directly under each field with a problem, focus moves to the first error, and nothing the user typed is lost. Errors clear as soon as the entry is fixed.
- **Saved draft:** What the user types in the contact form is saved in `localStorage` and restored if they leave and come back. The draft is removed after a successful submit or when the user selects **Clear Saved Draft**.
- If browser storage is blocked, both features still work; they just do not remember anything.

## Features

- Semantic `header`, `nav`, `main`, and `footer` on every page, with `lang="en"`
- Responsive image with `picture` and `source` on the home page
- `figure` with `figcaption` on the About page
- `video` with a captions track and fallback text on the home page
- Contact form with `fieldset` and `legend` groups, HTML validation attributes as a fallback, and JavaScript validation messages
- Skip-to-content link, visible keyboard focus, and `aria-current="page"` on the active navigation link
- Text contrast of at least 5.8:1 (WCAG AA requires 4.5:1)

## How to run

No build step is needed. Download or clone the repository and open `index.html` in a web browser. Keep all of the files in the same folder.

## Notes and known limitations

- **Video:** The home page expects `media/boutique-fashion-show.mp4` and `media/boutique-fashion-show.vtt`. These files are not included. Until they are added, the video area shows the poster image or the fallback text.
- **Contact form:** The form demonstrates HTML structure, JavaScript validation, and saved drafts only. A live site would need a server-side handler to receive submissions.
- **Email address:** `hello@elegantchicboutique.example` is a sample address.
- **Images:** The photographs are hosted on Unsplash and are for illustration. Replace them with boutique-owned or properly licensed images before real use.
