# babylonjs-lit-github-starter

A modern starter template combining BabylonJS for 3D rendering with Lit for the user interface.

[![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://github.com/codespaces/new?repo=axeljaeger/babylonjs-lit-github-starter)

[![Checked with Biome](https://img.shields.io/badge/Checked_with-Biome-60a5fa?style=flat&logo=biome)](https://biomejs.dev)

## Features

- 🎮 **BabylonJS 3D Rendering** - Powerful 3D engine with tree-shakeable imports
- 🔥 **Lit 3** - Small web components, without a router or state library
- 🚀 **Vite** - Lightning-fast development and optimized production builds
- 📘 **TypeScript** - Full type safety and IntelliSense support
- 🎨 **Modern UI** - Styled overlay components that interact with the 3D scene
- 🔧 **Biome** - Fast formatting and linting
- 📦 **GitHub Pages Ready** - Automatic deployment workflow included

## What's Included

This starter demonstrates:

- Full-screen 3D canvas with BabylonJS
- Interactive Lit components overlaying the 3D scene
- Control panel to manipulate the scene
- FPS counter displaying real-time frame rate
- Sphere color changing (red, green, blue)
- Camera reset functionality
- Proper TypeScript typing throughout
- A custom element that wraps BabylonJS

## Getting Started

### Prerequisites

- Node.js 20.19+, 22.12+ or 24+ (24 recommended)
- npm or yarn

### Installation

1. **Use this template** to create a new repository (or clone it):

   ```bash
   git clone https://github.com/axeljaeger/babylonjs-lit-github-starter.git
   cd babylonjs-lit-github-starter
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Start the development server**:

   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to `http://localhost:5173`

The dev server is only reachable from your own machine. To open the app on another device in a network you trust, run `npm run dev -- --host`.

## Development Commands

- `npm run dev` - Start the development server with hot reload
- `npm run build` - Check the types and build for production
- `npm run build:analyze` - Build and write a [Sonda](https://sonda.dev/) bundle size report to `dist/bundle-report.html`. Every pull request gets the same report from [bundle-report-action](https://github.com/axeljaeger/bundle-report-action), linked in a comment that also shows how the sizes change. It is also in the **Artifacts** tab, once you enable **Pull Request Artifacts** in the feature preview of your GitHub account
- `npm run preview` - Preview the production build locally
- `npm run test:e2e` - Build the app, open it in a real browser and check that the 3D scene appears. Install the browser once with `npx playwright install chromium`. The same test runs for every pull request and before every deployment.
- `npm run lint` - Run Biome linter
- `npm run format` - Check the formatting with Biome
- `npm run format:fix` - Format code with Biome

## Project Structure

```
babylonjs-lit-github-starter/
├── .github/
│   └── workflows/
│       ├── biome.yml             # Linting and formatting
│       ├── browser-test.yml      # Checks the 3D scene in a real browser
│       ├── bundle-report.yml     # Bundle size report for pull requests
│       ├── publish-to-pages.yml  # GitHub Pages deployment workflow
│       └── pull-request.yml      # Browser test and automatic dependency updates
├── .devcontainer/
│   └── devcontainer.json       # Dev container configuration
├── .vscode/
│   └── extensions.json         # Recommended VS Code extensions
├── e2e/
│   └── app.spec.ts            # Browser test
├── src/
│   ├── components/
│   │   ├── app-sidebar.ts     # Control panel element
│   │   └── babylon-canvas.ts  # BabylonJS engine, scene and render loop
│   ├── app-root.ts            # Root element - holds the state
│   ├── main.ts                # Entry point - registers the elements
│   ├── style.css              # Global styles
│   └── vite-env.d.ts          # Vite type definitions
├── public/
│   └── favicon.svg
├── index.html                  # HTML entry point
├── package.json                # Dependencies and scripts
├── tsconfig.json               # TypeScript configuration
├── vite.config.ts              # Vite configuration
├── playwright.config.ts        # Browser test configuration
├── biome.json                  # Biome configuration
└── README.md                   # Documentation
```

## How It Works

### BabylonJS Scene

The 3D scene lives in the custom element `src/components/babylon-canvas.ts`. It includes:

- An ArcRotateCamera that orbits the sphere
- HemisphericLight for illumination
- A sphere with a material
- A ground plane

### Integration Pattern

```ts
html`
  <babylon-canvas color=${this.color} @fps-change=${this.onFpsChange}></babylon-canvas>
  <app-sidebar
    color=${this.color}
    fps=${this.fps}
    @color-change=${this.onColorChange}
    @reset-camera=${() => this.babylon.resetCamera()}
  ></app-sidebar>
`;
```

`app-sidebar.ts` knows nothing about BabylonJS and only works with attributes and events.

### Why It Is Built This Way

- **A custom element for the 3D scene**: Lit is made for writing your own HTML elements. `<babylon-canvas color="red">` works like a built-in element, so you can also use it in plain HTML or in another framework.
- **Attributes in, events out**: Like `<input>` or `<video>`, the elements get their values as attributes and report changes as events. `<app-root>` holds the state and connects them.
- **A method for the camera**: Resetting is a one-time action and not a state, so `resetCamera()` is a method, like `play()` of a `<video>`.
- **Lifecycle**: The scene is created in `firstUpdated`, because the canvas does not exist earlier. `disconnectedCallback` disposes it. If the element is added to the page again, `connectedCallback` creates a new scene.
- **State only for the UI**: BabylonJS has its own render loop, so the camera and the material are normal fields. A change to them does not render the element again.

## Deployment to GitHub Pages

The repository includes a GitHub Actions workflow that automatically builds and deploys your project to GitHub Pages on every push to the default branch.

### Setup

1. Go to your repository **Settings** → **Pages**
2. Under "Source", select **GitHub Actions**
3. Push to your default branch, and the workflow will automatically deploy

The workflow file is located at `.github/workflows/publish-to-pages.yml`

The build uses relative paths, so it works for any repository name.

## Customization

### Adopting the Template

In your own project:

1. Update the `name` field in `package.json`
2. Update the title in `index.html`
3. Update the repository link in `src/components/app-sidebar.ts`

### Adding More Components

Create new Lit components in `src/components/`:

```ts
import { html, LitElement } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('my-greeting')
export class MyGreeting extends LitElement {
  @property() name = 'World';

  render() {
    return html`<div>Hello, ${this.name}!</div>`;
  }
}
```

### Modifying the 3D Scene

Edit `src/components/babylon-canvas.ts` to add more objects, lights, or change the scene setup. BabylonJS has extensive documentation and examples at [babylonjs.com](https://www.babylonjs.com/).

## Automatic Dependency Upgrades

[Dependabot](https://github.com/dependabot) creates pull requests for outdated dependencies. In your own project, updates are not merged automatically. To let `.github/workflows/pull-request.yml` merge minor and patch updates as soon as all workflows succeed, open **Settings** → **Secrets and variables** → **Actions** → **Variables** and create the variable `DEPENDABOT_AUTO_MERGE` with the value `true`.

## Technologies Used

- [BabylonJS](https://www.babylonjs.com/) - 3D rendering engine
- [Lit](https://lit.dev/) - Web components library
- [Vite](https://vite.dev/) - Build tool and dev server
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Biome](https://biomejs.dev/) - Linting and formatting

## Related Work

- [babylonjs-angular-github-starter](https://github.com/axeljaeger/babylonjs-angular-github-starter) - BabylonJS + Angular
- [babylon-lite-angular-github-starter](https://github.com/axeljaeger/babylon-lite-angular-github-starter) - Babylon Lite + Angular
- [babylonjs-react-github-starter](https://github.com/axeljaeger/babylonjs-react-github-starter) - BabylonJS + React
- [babylonjs-svelte-github-starter](https://github.com/axeljaeger/babylonjs-svelte-github-starter) - BabylonJS + Svelte
- [babylonjs-vite-ts-github-starter](https://github.com/axeljaeger/babylonjs-vite-ts-github-starter) - BabylonJS + Vite + TypeScript
- [BabylonJS Playground](https://playground.babylonjs.com/) - Online BabylonJS editor

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Contributing

Contributions are welcome! Feel free to submit issues or pull requests.
