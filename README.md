# Orium Works — Full Website V2

Static, dependency-free English website for oriumwork.com. Includes an animated landing page, standalone Overview, Architecture, Sandbox, Developers, Documentation, Execution Workspace, and 404 pages.

## Run locally

Extract the ZIP. Open index.html or serve the extracted directory with `python -m http.server 8000` and visit `http://localhost:8000`. Serving through HTTP is recommended for consistent local storage behavior.

## GitHub Pages

1. Upload all extracted files and folders to the root of your repository, including `assets/`, `CNAME` and `.nojekyll`.
2. In repository Settings > Pages, choose Deploy from a branch, main, / (root).
3. Verify the domain setting is `oriumwork.com`; configure DNS with your registrar before enabling HTTPS. DNS changes are not performed by this package.

## Configuration

X links point to https://x.com/OriumWorks. Contract Address opens a Coming Soon dialog. No contract address is provided. Update that dialog on all pages after the official address is verified.

## Local workspace

Six scenario presets, configurable policy and expiration, local evaluation, individual checks, policy import/export, saved policy, up to 50 local history entries, and JSON receipt export. Browser storage is local only. The included engine is a local reference implementation, not a production SDK. There is no wallet connection, live state simulation, transaction signing, execution, deployed smart contract, or onchain proof. All example amounts and transaction inputs are hypothetical.

## Tests

Run `node tests/engine.test.cjs`. Engine assertions and static HTML link/anchor checks passed during packaging. Browser navigation was blocked by the test environment; desktop/mobile visual and end-to-end interaction checks are not confirmed. Review the website in your own browser before publishing.
