# Scayllo Website

Static marketing site for **Scayllo** — AI workers for local service businesses worldwide that live on calls and WhatsApp leads.

- Dark theme with lime accent, inspired by the original Scayllo app UI (original code and copy).
- WhatsApp Worker is live via partner referral link (`https://app.getgabs.com/register?ref=SAC6267`) with referral disclosure.
- Voice, reviews, social/SEO/ads, website and CRM are shown as partner fulfilment — scope and price confirmed before payment.
- 12 industry playbooks, indicative pricing, free-audit form (WhatsApp/email fallback, no backend), FAQ, terms and privacy pages.
- No analytics or tracking by default.

## Files

| File | Purpose |
|---|---|
| `index.html` | Homepage: hero, AI workers, industries, why-Scayllo, pricing, audit form, FAQ |
| `styles.css` | All styling (responsive, mobile nav) |
| `script.js` | Industry cards, mobile nav, audit-form WhatsApp/email handoff |
| `terms.html` / `privacy.html` | Legal pages |
| `.gitignore` | Standard ignores |

Preview locally: open `index.html` in a browser, or run `python3 -m http.server 8000` in this folder and visit `http://localhost:8000`.

## Push to GitHub

1. Create a new empty repository on GitHub (e.g. `scayllo-website`) — do not add a README there.
2. In this folder:

```bash
git init
git add .
git commit -m "Scayllo website v1"
git branch -M main
git remote add origin https://github.com/<your-username>/scayllo-website.git
git push -u origin main
```

(Or connect GitHub in Muse and ask it to push this folder.)

## Deploy options

### GitHub Pages (free)
Repo → Settings → Pages → Source: `main` branch, root folder. Site appears at `https://<your-username>.github.io/scayllo-website/`.
Custom domain: Settings → Pages → Custom domain → `scayllo.com`, then at your registrar add:
- `A` records for `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
- `CNAME` for `www` → `<your-username>.github.io`
Enable "Enforce HTTPS" once the certificate is issued.

### Vercel / Netlify (free tiers)
Import the GitHub repo, framework preset "Other"/static, no build command, output directory = root. Then add `scayllo.com` in the project's Domains settings and follow the DNS records they show.

### Hostinger (existing domain parking)
Either upload these files to `public_html` via File Manager/FTP, or keep hosting elsewhere and only change DNS at Hostinger to point `scayllo.com` to GitHub Pages/Vercel/Netlify as above. Do not delete existing DNS/email records without checking what they are for.

## Before going live — checklist

- [ ] Confirm the WhatsApp number in `index.html`/`script.js` (currently India +91 97797 52889) is the number that should receive audit requests.
- [ ] Create/verify the `hello@scayllo.com` mailbox used by the email fallback, or change it.
- [ ] Re-check partner pricing on the partner page; update indicative prices if changed.
- [ ] Add analytics (GA4/Meta Pixel) only if wanted, and update `privacy.html` if you do.
- [ ] Add a real form backend (e.g. Formspree/CRM) if WhatsApp/email handoff is not enough.
- [ ] Legal review of `terms.html`/`privacy.html` for your entity and target countries.

## Editing notes

- Industry cards are generated from the `INDUSTRIES` array in `script.js` — edit there, not in HTML.
- Colours are CSS variables at the top of `styles.css` (`--lime` is the accent).
- Keep copy honest: no invented stats, testimonials or guarantees; partner services stay "confirmed before you pay" until fulfilment terms are signed.
