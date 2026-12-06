# Salteñas Bolivianas — website

A static, 3-page website for selling Bolivian salteñas. No build step, no server code — it runs as-is on **GitHub Pages**.

| Page | File | What it does |
|------|------|--------------|
| Menu & Offers | `index.html` | Marketing page: flavors and pack offers (single, media docena, docena, fiesta pack) |
| How to Order | `order.html` | Order builder with automatic pack pricing → sends the order on WhatsApp → pay with Zelle to 312-358-3889 |
| Contact | `contact.html` | Contact form emailed to the owner (via FormSubmit.co) + WhatsApp chat link |

`thanks.html` is shown after the form is sent when JavaScript is off.

## Change prices, flavors, phone or email

Edit **`js/config.js`**. Every page reads it, so prices, flavors, the promo banner, the WhatsApp/Zelle number and the contact email all update from that one file.

> The phone and email also appear as plain-text fallbacks inside the HTML files. If you change them, search & replace `312-358-3889`, `13123583889` and the email in the `.html` files too.

## Languages (English / Spanish)

Visitors switch languages with the 🇺🇸 / 🇧🇴 flag buttons in the header. The choice is remembered on their device. First-time visitors whose browser is in Spanish see Spanish automatically. A link can force a language: `index.html?lang=es`.

- **English text** is written directly in the `.html` files.
- **Spanish text** for those elements is in **`js/i18n.js`** (`es` section), matched by their `data-i18n="key"` attribute.
- Text built by JavaScript (order summary, WhatsApp messages, form messages) is in the `ui` section of `js/i18n.js`, in both languages.
- Flavor descriptions, pack notes and the promo banner are bilingual `{ en, es }` values in `js/config.js`.

When you add a new sentence to a page, give it a `data-i18n="some.key"` attribute and add `"some.key": "Spanish text"` to `js/i18n.js`.

## Contact form email (one-time activation)

GitHub Pages can't send email by itself, so the form uses the free service [FormSubmit.co](https://formsubmit.co).

1. After publishing, open the Contact page and send a test message.
2. FormSubmit emails an **activation link** to the contact address. Click it once.
3. From then on, every message is delivered to that inbox.

Optional: after activating, FormSubmit gives you a random alias (like `https://formsubmit.co/el/abc123`). Put that alias in place of the email in `js/config.js` and `contact.html` to hide your address from spam bots.

## Publish on GitHub Pages

1. Push this folder to a GitHub repository (files at the repo root).
2. In the repo: **Settings → Pages → Build and deployment → Source: Deploy from a branch**.
3. Choose the branch (e.g. `main`) and folder **`/ (root)`**, then **Save**.
4. After a minute the site is live at `https://<your-user>.github.io/<repo-name>/`.

All links are relative, so the site works under the `/<repo-name>/` sub-path. The `.nojekyll` file tells GitHub to serve the files exactly as they are.

## Preview locally

```bash
python3 -m http.server 8765
```

Then open http://localhost:8765.
