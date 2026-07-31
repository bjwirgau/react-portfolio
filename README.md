# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Contact form

The contact form submits messages through FormSubmit. Copy `.env.example` to
`.env.local` and configure the recipient address:

```sh
VITE_CONTACT_EMAIL=you@example.com
```

For deployed builds, configure `VITE_CONTACT_EMAIL` in the hosting provider's
build environment. The first submission to a new recipient triggers a FormSubmit
activation email that must be confirmed before messages are delivered.

## Project links

GitHub links for project cards can be configured through environment variables:

```sh
VITE_PORTFOLIO_GITHUB_URL=https://github.com/bjwirgau/react-portfolio
VITE_RESTAURANT_GITHUB_URL=https://github.com/your-account/your-repository
```

Projects without a configured GitHub URL do not display the link.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
