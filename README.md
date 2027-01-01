# mrsquaare.fr

MrSquaare's personal website

## Table of contents

- [About](#about)
  - [Built with](#built-with)
- [Getting started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
- [Usage](#usage)
- [Contributing](#contributing)
- [Security](#security)
- [License](#license)

## About

The website presents MrSquaare and their curriculum vitae, in English and French. It is live at [mrsquaare.fr](https://mrsquaare.fr).

This repository is a monorepo:

- [Website](apps/web)
- [ESLint configuration](packages/eslint-config)

### Built with

- [React](https://react.dev/)
- [TanStack Router](https://tanstack.com/router)
- [Sandwich UI](https://sandwich-ui.mrsquaare.fr/)
- [Paraglide JS](https://inlang.com/m/gerre34r/library-inlang-paraglideJs)
- [Vite](https://vite.dev/)
- [Turborepo](https://turborepo.com/)

## Getting started

### Prerequisites

1. Install [Node.js](https://nodejs.org/) (version in [.nvmrc](.nvmrc))
2. Install [pnpm](https://pnpm.io/installation) (version in [package.json](package.json))

### Installation

1. Clone the repository:

```shell
git clone https://github.com/MrSquaare/mrsquaare.fr.git
```

2. Enter the repository:

```shell
cd mrsquaare.fr
```

3. Install the dependencies:

```shell
pnpm install
```

## Usage

Start the website locally:

```shell
pnpm dev
```

## Contributing

Bug reports, feature requests, and pull requests are welcome.
See the [Contributing Guide](CONTRIBUTING.md).

## Security

See the [Security Policy](SECURITY.md).

## License

Distributed under the [MIT](https://choosealicense.com/licenses/mit/) License.
See [LICENSE](LICENSE) for more information.
