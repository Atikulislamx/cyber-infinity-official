# Cyber Infinity — Website

Bilingual (English / বাংলা) static website for **Cyber Infinity** — social media security,
account recovery, verification and digital growth services by Atikul Islam Rabbi.
No build step, no framework. Plain HTML/CSS/JS, ready for GitHub Pages.

## Pages / পেজসমূহ

| File | Page |
|---|---|
| `index.html` | Home — hero, stats, services, process, founder |
| `services.html` | All services with category filter |
| `about.html` | About / founder, why us, process |
| `contact.html` | Problem submission form (WhatsApp), FAQ, contact |
| `404.html` | Custom not-found page (GitHub Pages serves it automatically) |

Shared header/footer live in `js/layout.js` — edit navigation there once, every page updates.
হেডার/ফুটার `js/layout.js`-এ আছে — একবার বদলালেই সব পেজে আপডেট হবে।

---

## ✏️ How to update / কীভাবে আপডেট করবেন

### Add or edit a service / সার্ভিস যোগ বা বদলানো
Open **`js/services-data.js`**. Copy one whole block `{ ... },`, paste it before the
closing `];`, change the icon, category, title and description (English + Bangla). Save.
The service appears on the home page and services page automatically.
Categories: `recovery`, `security`, `growth`, `creative`.

`js/services-data.js` খুলুন। একটি পুরো ব্লক `{ ... },` কপি করে `];`-এর আগে পেস্ট করুন,
আইকন, ক্যাটাগরি, শিরোনাম ও বিবরণ (English + বাংলা) বদলে সেভ করুন। সার্ভিসটি হোম ও
সার্ভিস পেজে নিজে নিজে দেখা যাবে।

### Change phone / email / links / ফোন, ইমেইল, লিংক বদলানো
Edit `SITE_CONFIG` at the top of **`js/services-data.js`** — WhatsApp number, email,
portfolio, Upwork and LinkedIn links update everywhere (buttons, form, footer).

### Change text / লেখা বদলানো
Page text lives in the `.html` files. Every bilingual element has `data-en="..."`
and `data-bn="..."` — edit both. The EN/বাংলা toggle switches them.

### Change colors / রঙ বদলানো
Edit the CSS variables at the top of `css/styles.css` (`--accent` is the orange).

### Change founder photo / ছবি বদলানো
Replace `assets/founder.jpg` with your new photo (keep the same file name).

---

## 🚀 Deploy / প্রকাশ করা

### First time (GitHub Pages)
1. Create a public GitHub repository named **`cyber-infinity`**.
2. Push this folder's contents to the `main` branch:
   ```bash
   git remote add origin https://github.com/Atikulislamx/cyber-infinity.git
   git push -u origin main
   ```
3. In the repo: **Settings → Pages → Source: Deploy from a branch → `main` / (root)**.
4. Site goes live at `https://atikulislamx.github.io/cyber-infinity/`
   (or under your custom domain if configured).

### Updating later / পরে আপডেট
Edit files → commit → push. GitHub Pages redeploys automatically in ~1 minute.
```bash
git add .
git commit -m "Update services"
git push
```
You can also edit `js/services-data.js` directly on github.com (pencil icon) —
no computer setup needed for small changes.

---

## Notes
- The problem form stores nothing; it opens WhatsApp with a prefilled message.
- Recovery/verification services are framed as legitimate, policy-compliant support
  through official channels.
- Motion respects `prefers-reduced-motion`.
