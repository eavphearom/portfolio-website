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

## Contact delivery

The default form validates required fields, email format, message length and whitespace. It never claims to send a message. With `profile.email` configured, submission opens a mailto draft in the visitor's email client, where they must send it themselves.

For direct delivery, connect a hosted form service (such as Formspree) or your own endpoint in `src/sections/Contact.jsx`:
1. Create and verify your form endpoint with the provider.
2. Submit the validated name/email/subject/message using `fetch`.
3. Add pending and failure states; display success only after a successful provider response.
4. Configure spam protection and allowed origins with the provider. Keep secret API keys on a server, never in Vite client variables.

## Accessibility and interactions

Includes a keyboard skip link, semantic section landmarks, visible focus states, active navigation, a mobile menu that closes on Escape, native modal focus containment/Escape dismissal, reduced-motion support, and labeled form controls. The code editor is a visual profile demonstration; Run profile changes its local terminal output and does not execute arbitrary code.

## Deployment

Run `npm run build` and deploy `dist/` to a static host such as Vercel, Netlify, or Cloudflare Pages. This project has not been published automatically. Fonts and previews are bundled locally and require no image/CDN account.

## Content added

Contact email and all three social profiles are configured, along with the supplied portrait. Go Shoes has a storefront link and a separate Admin demo link in its case study. PR Cinema is included as a static frontend course project with the supplied artwork and GitHub Pages URL. The timeline now reflects the supplied CV: GTech Cambodia (October 2025-August 2026), BELTEI International University (2024-Present), and ETEC Center (2025).

Remaining optional content: Easy Tinh demo/repository links; per-project GitHub repository URLs; real Go Shoes, Easy Tinh and professional-work screenshots. PR Cinema's precise implementation stack can be added when confirmed. The CV image is used as a source for career details, not published as a downloadable file.
