# Harshini R — Personal Portfolio

**Live Website:** `https://harshini-r-21.github.io/responsive-portfolio/` *(replace with your deployed GitHub Pages URL)*

A responsive, editorial-style personal portfolio website built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Tech Stack

- **Framework:** React 18 + Vite
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion (with `prefers-reduced-motion` support)
- **Icons:** Lucide React
- **Hosting:** GitHub Pages (`base: '/responsive-portfolio/'`)

## Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```
4. Preview the production build locally:
   ```bash
   npm run preview
   ```

## Deploy to GitHub Pages

This project is pre-configured for a GitHub repository named `responsive-portfolio` (`base: '/responsive-portfolio/'` in `vite.config.js`).

1. Push this project to your GitHub repository `https://github.com/HARSHINI-R-21/responsive-portfolio`.
2. Run the deploy script:
   ```bash
   npm run deploy
   ```
3. In your GitHub repository, go to **Settings → Pages**, and ensure the source is set to the `gh-pages` branch (`/ (root)`).

## Remaining Configuration Placeholders

Update the following placeholders before publishing:

- **Email & LinkedIn:** Update `emailPlaceholder` and `linkedinPlaceholder` in `src/data/portfolioData.js`.
- **Project Repository URLs:** Update `githubUrl` for each project in `src/data/portfolioData.js`.
- **Profile Photo:** Replace the placeholder card in `src/components/Hero.jsx` with your portrait image.
- **Contact Form Delivery:** The contact form currently performs client-side validation only. Connect a service such as Formspree, EmailJS, or a custom backend in `src/components/Contact.jsx` to enable message delivery.
