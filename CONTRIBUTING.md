# Contributing Guide

## Table of contents

- [Guidelines](#guidelines)
- [Getting started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
- [Development](#development)

## Guidelines

Read the [Guidelines](GUIDELINES.md) before opening an issue or a pull request.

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

## Development

Start the development servers:

```shell
pnpm dev
```

Build the packages:

```shell
pnpm build
```

Type check the code, after a build:

```shell
pnpm --filter @mrsquaare-fr/web typecheck
```

Lint and check the format of the code, after a build:

```shell
pnpm root:check
pnpm check
```

Fix the lint and format issues:

```shell
pnpm root:check:fix
pnpm check:fix
```
