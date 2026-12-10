# Theng Web Apps

A collection of small web apps, built with React, TypeScript, Vite and MUI. The site is an installable PWA, hosted on GitHub Pages at `/theng-web-apps`.

## Apps

- **Fare Share**: split a bill between people.
- **Rice Purity**: take the Rice Purity test.
- **Num Pad Trainer**: practice number pad typing.
- **Fox Game**: find the word "FOX" in a grid of letters.

## Getting started

You need Node.js and pnpm.

```sh
pnpm install
pnpm dev
```

## Scripts

Run these from the repository root.

| Command        | Description                                     |
| -------------- | ----------------------------------------------- |
| `pnpm dev`     | Start the Vite dev server.                      |
| `pnpm build`   | Type-check and build the app.                   |
| `pnpm preview` | Serve the production build locally.             |
| `pnpm lint`    | Run ESLint.                                     |
| `pnpm style`   | Format all files with Prettier.                 |
| `pnpm deploy`  | Build and publish the app to GitHub Pages.      |

## Project structure

This is a pnpm workspace. The web app is in `apps/web`.

- `src/routes/`: the router, the main layout and the MUI theme.
- `src/views/`: one folder for each app.
- `src/components/`: shared components.

## License

See [LICENSE](LICENSE).
