<!-- ? ############################################# -->
<!-- ? Links -->

<!--
  Shields: https://shields.io/
  Unicode: https://www.amp-what.com/
  Spaces:  https://jkorpela.fi/chars/spaces.html
-->

<!-- ? ############################################# -->
<!-- ? Header -->

<a id="readme-top"></a>

<h1 align="center">

![nlobby4][logo]![banner][banner]

[![founded][founded]](https://github.com/nlobby4)
[![npm][npm]](https://www.npmjs.com/org/nlobby4)
[![website][website]](https://nlobby4.org)
[![discord][discord]](https://discord.gg/flockmod/)
[![flockmod][flockmod]](https://flockmod.com/r/nlobby4)

</h1>

<!-- ? ############################################# -->
<!-- ? Description -->

This repository is a template for creating standalone packages for node and
utilities that do not use browser APIs. It provides a preconfigured development
environment with a extensive set of common tools and workflows for linting,
formatting, testing, releasing and more.

If your package does not need to be a standalone repository, consider
contributing to the [packages monorepo](https://github.com/nlobby4/packages)
instead.

If this is not what you are looking for, check out the other available
[templates](https://github.com/orgs/nlobby4/repositories?q=template%3Atrue+archived%3Afalse).

<!-- ? ############################################# -->
<!-- ? URLs -->
<!-- markdownlint-disable MD013 -->

<div align="center">
  <span>ⓘ <a href="https://nlobby4.org/news/">[NEWS]</a></span>
  <span> 🖂 <a href="mailto:contact@nlobby4.org">[CONTACT]</a></span>
  <span> ★ <a href="../../issues/new?template=feature.yml">[REQUEST FEATURE]</a></span>
  <span> &#x26A0;&#xFE0E; <a href="../../issues/new?template=bug.yml">[REPORT BUG]</a></span>
</div>

<br>

<!-- markdownlint-enable MD013 -->
<!-- ? ############################################# -->
<!-- ? Table of Contents -->

<details>
  <summary>Table of Contents</summary>

  <ol>
    <li>
      <a href="#usage">Usage</a>
      <ul>
        <li><a href="#a-copy-to-an-existing-repository">A. Copy to an Existing Repository</a></li>
        <li><a href="#b-start-a-new-repository">B. Start a New Repository</a></li>
      </ul>
    </li>
    <li><a href="#what-is-included">What Is Included</a></li>
    <li><a href="#apply-these-changes">Apply These Changes</a></li>
    <li><a href="#for-outside-collaborators">For Outside Collaborators</a></li>
  </ol>

</details>

<!-- ? ############################################# -->
<!-- ? Main Area -->

## Usage

There are two ways to use this template:

### A. Copy to an Existing Repository

If you already have an existing repository, you can easily copy and paste the
specific files you need, or [download](../../archive/refs/heads/main.zip) the
repository as a ZIP file.

### B. Start a New Repository

This repository is marked as a **template**, which allows you to select it when
creating a new repository within the organization via GitHub. For external
collaborators, use the **Use this template** button at the top right of this
page.

> [!IMPORTANT]
>
> Do not clone this repository directly unless you intend to contribute to the
> template itself.

<p align="right">[<a href="#readme-top">back to top</a>]</p>

---

## What Is Included

| Path                                  | Purpose                                                               |
| ------------------------------------- | --------------------------------------------------------------------- |
| `.devcontainer/`                      | Dev container with Node.js via asdf, pre-installed VS Code extensions |
| `.github/workflows/ci-general.yml`    | PR checks for formatting, linting, typecheck, unused deps, etc.       |
| `.github/workflows/ci-privileged.yml` | Label automation, dependency review, PR title linting                 |
| `.github/workflows/ci-release.yml`    | Release workflow with semantic versioning via semantic-release        |
| `.github/workflows/ci-test.yml`       | Test workflow running the test script specified in `package.json`     |
| `.github/dependabot.yml`              | Weekly dependency updates for GitHub Actions and npm packages         |
| `.github/labeler.yml`                 | Automatic PR labeling by branch name, title, and changed files        |
| `.github/CODEOWNERS`                  | Code ownership definitions for automatic PR review assignments        |
| `.husky/`                             | Git hooks for conventional commit message linting and lint-staged     |
| `project/`                            | Minimal project setup that aligns with tooling configuration          |
| `scripts/linux/setup.sh`              | Environment setup script for local development                        |
| `scripts/linux/package/release.sh`    | Release packaging script                                              |
| `scripts/linux/package/smoke.sh`      | Smoke test script for release packages                                |
| `.cspell.json`                        | Spell check configuration                                             |
| `.editorconfig`                       | Editor formatting configuration                                       |
| `.markdownlint.json`                  | Markdown linting rules                                                |
| `commitlint.config.js`                | Conventional commit configuration with a commitizen prompt wizard     |
| `esbuild.config.js`                   | Esbuild configuration for bundling                                    |
| `eslint.config.js`                    | ESLint configuration for linting                                      |
| `jest.config.js`                      | Jest configuration for testing                                        |
| `prettier.config.js`                  | Formatting rules                                                      |
| `knip.json`                           | Unused dependency and export detection                                |
| `release.config.js`                   | Semantic-release configuration                                        |
| `typedoc.json`                        | Documentation generation which can be used with GitHub pages          |

> [!NOTE]
>
> If you are outside the organization you can checkout the
> [readme template](https://github.com/nlobby4/readme-template) for common
> GitHub markdown files and templates. These get applied to all repositories in
> the organization by default but not outside of it.

<p align="right">[<a href="#readme-top">back to top</a>]</p>

---

## Apply These Changes

After using this template to start a new project, you will have to make some
minor adjustments. The files include `TODO:` comments with instructions for easy
lookup. These comments can be removed once you have acknowledged their purpose.

The following table outlines the files you should modify and the changes you
need to make:

| File                     | Change                                          |
| ------------------------ | ----------------------------------------------- |
| `.github/CODEOWNERS`     | Add code owners                                 |
| `.github/dependabot.yml` | Add ignore rules if needed                      |
| `.gitattributes`         | Append "export-ignore"                          |
| `.licenseheader`         | Update license header to match `LICENSE`        |
| `.mailmap`               | Alias your flockmod username                    |
| `AUTHORS`                | Add project maintainers                         |
| `dictionary.txt`         | Maintain a dictionary of project-specific words |
| `jest.config.js`         | Adjust required test coverage goals             |
| `package.json`           | Update values to reference your project         |
| `LICENSE`                | [Choose a license](https://choosealicense.com/) |
| `README_TEMPLATE.md`     | Use this as the base for your own `README.md`   |
| `release.config.js`      | Configure npm publishing if needed              |

> [!NOTE]
>
> The community markdown files and PR/issue templates are provided by the
> organizations [.github](https://github.com/nlobby4/.github) repository. If you
> need to adjust them, copy the respective file into the `.github` directory and
> make the necessary changes.

### JS configuration

This template is preconfigured for TypeScript, but can be easily adapted for
JavaScript by using `index.js` as your export barrel, replacing all mentions of
`index.ts` with `index.js` and pasting `js.tsconfig.json` into the
`tsconfig.json` in `project/src/`.

### Pick correct package properties

The `package.json` has several fields that control how your package is resolved
by consumers. For most cases the provided dual `exports` field with the `main`
fallback is sufficient.

| Property                    | Purpose                                                                                                                                                  |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `exports`                   | Defines the public API of your package and how it is resolved by modern tools. Supports conditional exports for ESM/CJS dual builds and subpath exports. |
| `main`                      | Legacy entry point for older tools that do not support `exports`. Keep as a fallback.                                                                    |
| `bin`                       | Maps command names to executable files. Only needed for CLI tools.                                                                                       |
| `man` and `directories.man` | Defines Unix man pages for CLI tools. Only needed for CLI tools that ship documentation.                                                                 |
| `files`                     | Controls which files are included when publishing to npm. Make sure to include all necessary files and exclude development-only files.                   |

<p align="right">[<a href="#readme-top">back to top</a>]</p>

---

## For Outside Users

### Labeler

Ensure your repository has the following labels defined, as they are used by the
automated labeler and referenced in issue and PR templates. You can set these up
in the repositories issue tab:

`feat` `fix` `docs` `chore` `ci` `build` `refactor` `perf` `test` `style`
`revert` `breaking-change` `dependencies` `release`

### Semantic Release

We are using a GitHub App for authentication in the release workflow, as
semantic-release does not work on protected branches with the default
`GITHUB_TOKEN`. For simplicity, you can either remove the release workflow, or
follow
[this guide](https://gist.github.com/fq-stong/4e75263d42846eabd55376bc70081b5c)
to setup your own GitHub App and add the necessary secrets to your repository.

> [!IMPORTANT]
>
> The provided release workflow will not work outside of the nlobby4
> organization

<p align="right">[<a href="#readme-top">back to top</a>]</p>

---

<!-- ? ############################################# -->
<!-- ? Footer -->

<div align="right">

![footer][footer]

</div>

<!-- ? ############################################# -->
<!-- ? References -->

[logo]:
  https://media.githubusercontent.com/media/nlobby4/organization/refs/heads/main/project/repo/readme/logo-readme.png
[banner]:
  https://media.githubusercontent.com/media/nlobby4/organization/refs/heads/main/project/repo/readme/banner-readme.png
[footer]:
  https://media.githubusercontent.com/media/nlobby4/organization/refs/heads/main/project/repo/readme/footer-readme.png
[founded]: https://img.shields.io/badge/founded:2024-black?logo=github
[npm]: https://img.shields.io/badge/npm%20packages-black?logo=npm&color=000000
[website]:
  https://img.shields.io/badge/nlobby4.org-black?logo=firefoxbrowser&logoColor=white&color=000000
[discord]:
  https://img.shields.io/badge/discord-black?logo=discord&logoColor=white
[flockmod]: https://img.shields.io/badge/r/nlobby4-black
