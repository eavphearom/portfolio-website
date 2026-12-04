# Eav Phearom — Developer Portfolio

A responsive React + Vite portfolio with Tailwind CSS, Motion, Lucide icons, and locally bundled fonts. No backend is required.

## Run

```sh
npm install
npm run dev
```

On Windows PowerShell with script restrictions, use `npm.cmd` instead of `npm`.

```sh
npm run build
npm run preview
npm run lint
```

## Structure

```text
public/favicon.svg          Personal favicon
src/
  components/              Navigation, editor, previews, shared section and links
  sections/                Hero, About, Skills, Projects, Experience, Services, Contact
  data/portfolio.js        Profile, projects, skills and experience content
  App.jsx                  Page composition and reduced-motion configuration
  index.css                Tailwind setup, design tokens and responsive styles
  main.jsx                 React entry point
```

## Replace before publishing

Edit `src/data/portfolio.js`:
- Set `profile.email` and GitHub, LinkedIn, Telegram URLs. Null links intentionally render as unavailable, rather than navigating to fake profiles.
- Add a portrait path to `profile.portrait`, for example `/images/profile.webp`.
- Add project screenshots to `public/images/` and set each project's `screenshot`, `github` and `demo` values. Preview illustrations are explicitly labeled concepts, not real screenshots.
- Complete company/job title/dates, university/degree, and courses only with accurate details. Professional POS contributions are distinguished from personal projects.
- Review project contributions and the illustrative workflow diagrams.
- Add your production URL and a social-sharing image to `index.html` when hosting is configured.

## Contact links

The Contact section uses direct Gmail, Telegram, LinkedIn, Facebook, and TikTok cards. Gmail opens a compose window addressed to `profile.email`; visitors sign in and send their own message. GitHub is shown separately.

Edit `src/data/portfolio.js`: `profile.socials` contains existing social links, and `profile.contactSocials` contains Facebook and TikTok URLs. Missing links display an unavailable state instead of navigating to an invented profile.

Web3Forms is no longer called by the Contact section. Its previous service module and local environment configuration are unused; no form-service key is needed for the contact cards.

## Accessibility and interactions

Includes a keyboard skip link, semantic section landmarks, visible focus states, active navigation, a mobile menu that closes on Escape, native modal focus containment/Escape dismissal, reduced-motion support, and accessible contact links. The code editor is a visual profile demonstration; Run profile changes its local terminal output and does not execute arbitrary code.

## Deployment

Run `npm run build` and deploy `dist/` to a static host such as Vercel, Netlify, or Cloudflare Pages. This project has not been published automatically. Fonts and previews are bundled locally and require no image/CDN account.

## Content added

Contact email and all three social profiles are configured, along with the supplied portrait. Go Shoes has a storefront link and a separate Admin demo link in its case study. PR Cinema is included as a static frontend course project with the supplied artwork and GitHub Pages URL. The timeline now reflects the supplied CV: GTech Cambodia (October 2025-August 2026), BELTEI International University (2024-Present), and ETEC Center (2025).

Remaining optional content: Easy Tinh demo/repository links; per-project GitHub repository URLs; real Go Shoes, Easy Tinh and professional-work screenshots. PR Cinema's precise implementation stack can be added when confirmed. The CV image is used as a source for career details, not published as a downloadable file.
