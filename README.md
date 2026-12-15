Hey there curious clicker! 

Thanks for checking out the source code to my portfolio project! These days, we've seen it's faster and more simple to whip up a website with no code tools such as squarespace or webflow, but there's really no substitute for full control at a low, low price of free 😃! I've described the major components and my thoughts behind including them in my project. Feel free to use any part of this project for academic purposes! 

🍀 Good luck & happy developing 

Brenna


<hr>



## Tech Stack

### [React + Vite](https://vitejs.dev/)

Vite is a next-generation frontend build tool that significantly improves the development experience. It's faster, leaner, and more powerful, making it a fantastic choice for modern web development. Developed by Evan You, the creator of Vue.js, Vite offers a development server with Hot Module Replacement (HMR) and an optimized build process, out-of-the-box.

✨💭✨ _I wanted to combine the rich functionality of a React app with the resource efficiency of a Vite app._


### [React Bootstrap](https://react-bootstrap.netlify.app/)

React Bootstrap is a front-end framework that merges the versatility of React and the styling ease of Bootstrap. Built as an alternative to the standard Bootstrap JavaScript, it provides React-based components that make it easier than ever to create visually appealing, responsive designs.

✨💭✨ _I use it for the responsive navbar; everything else is styled with plain CSS and a small set of design tokens, described in [DESIGN.md](DESIGN.md)._

### [React Scroll](https://www.npmjs.com/package/react-scroll)

React Scroll is a lightweight library that adds smooth scrolling and scrollspy functionality to your React applications. With this library, you can easily navigate through different sections of a single-page application or scroll to specific elements within your site, enhancing user experience and engagement.

✨💭✨ To give the site a modern feel, I wanted to incorporate effects that automatically scroll to the appropriate elements.

### Custom career timeline

The "My Journey" timeline is built from scratch with plain React and CSS: filter chips for work, education and awards, stops that fade in as you scroll (unless you've asked your device to reduce motion), and a "What's next" card at the end.

✨💭✨ _I started with a timeline library, but building my own gave me full control over the look, the filters and accessibility._

### Light & dark mode

The whole site runs on CSS custom properties, so a single `data-theme` attribute switches between a warm, sunlit light theme and a cozy dark one. It follows your device setting until you pick a theme with the switch in the header, and then it remembers your choice.

✨💭✨ _Same studio, after sunset._

### [Playwright](https://playwright.dev)

Playwright is a versatile end-to-end testing framework designed for testing modern web applications across all major browsers. It offers powerful features for browser automation, including support for headless testing, multi-page scenarios, and network interception, making it ideal for both UI and functional testing.

✨💭✨ _I wanted to use a UI testing framework to verify functionality and quality before I push to deployment. I decided on Playwright because I may be using it in the future, and wanted to familiarize myself with how it works._ 

### Honorary Mentions to HTML, CSS, and pure Javascript for always being there ❤️


<hr>

## Getting started

You'll need [Node.js](https://nodejs.org/) installed.

```bash
npm install        # install dependencies
npm run dev        # start the dev server at http://localhost:5173
npm run lint       # check the code with ESLint
npm run build      # build the site into dist/
npx playwright test  # run the end-to-end tests (Chromium, Firefox and WebKit)
npm run deploy     # build and publish to GitHub Pages by hand
```

You usually won't need `npm run deploy`: every push to `main` runs the Playwright tests in GitHub Actions, and once they pass, the site is built and published to the `gh-pages` branch automatically. You can also start a deploy from the Actions tab ("Deploy to GitHub Pages", then "Run workflow").

The first time you run the tests, install the browsers with `npx playwright install`.

## Project layout

- `src/pages/`: the page sections (Home, About, Career Timeline, Projects, Contact)
- `src/components/`: shared pieces such as the header, footer, section headings, project cards and theme switch
- `src/data/`: the content! `timeline.js` and `projects.js` hold every timeline stop and project card, so updating the site usually means editing just these files
- `src/App.css`: the light and dark theme tokens and global styles
- `public/`: images, the résumé PDF and the paper textures
- `tests/`: Playwright tests
- `DESIGN.md`: the design system (colors, type, spacing and components)

