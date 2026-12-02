<p align="center"><img src="docs/media/folvant-banner.png" alt="Folvant. — transparent Stock Token baskets" width="100%"></p>

# Folvant.

**Build, compare, and own Stock Token baskets.**

Explore allocation templates, set component weights, and inspect what a basket share represents. Compare a historical mix, save your shortlist, and review vault operations through your own wallet.

[Website](https://folvant.space) · [X / @UseFolvant](https://x.com/UseFolvant) · [Architecture](docs/ARCHITECTURE.md) · [Deployment](docs/DEPLOYMENT.md)

**Version 1.0.12 · Node.js 24 · SQLite · Browser-wallet execution**

## Workspace

| Area | Purpose |
| --- | --- |
| Discover | Explore and inspect allocation templates. |
| Basket Radar | Customize a mix, compare historical price paths with SPY, preview allocations, and model explicit component shocks. |
| Watchlist | Star templates and keep a browser-local shortlist. |
| Builder | Choose 2–12 supported Stock Tokens, positive weights totaling 100%, and initial per-share quantities. |
| Onchain baskets | Import compatible addresses and inspect runtime, supply, active backing, and segregated exits. |
| Token market | Request fresh OpenOcean quotes and review supported buys/sells through your wallet. |
| Portfolio | Separate basket shares, loose tokens, pending exits, and recorded activity. |
| Encrypted drafts | Share a password-protected composition link encrypted in the browser. |
| Data & Network | Inspect sources, methodology, and the separate Elysium project-token context. |

Templates are reference mixes until a user creates and funds a vault. Saving a mix does not change a deployed vault. Ordinary working drafts and activity remain browser-local; only shared draft-link payloads are encrypted.

## Network contexts

| Context | Network | Gas |
| --- | --- | --- |
| FOLVANT project token / Montra | Elysium Kinetiq **99901** | **HYPE** |
| Existing Stock Token baskets | Robinhood Chain **4663** | **ETH** |

The project token is separate from basket shares. A project-token launch does not migrate basket contracts or grant ownership of their assets. No token ticker, contract address, supply, or completed launch is implied by this package.

The shared HYPE status uses the verified Elysium balance for the current account. Existing basket transaction checks retain their actual execution network.

## Run locally

Requires Node.js **24.x**, npm, and internet for initial installation and public live reads.

~~~bash
git clone https://github.com/Folvant/folvant-app.git
cd folvant-app
cp .env.example .env
npm ci
npm run build
npm test
npm start
~~~

Open **http://127.0.0.1:3140**. For local use, set APP_ORIGIN=http://127.0.0.1:3140 in .env. Production uses APP_ORIGIN=https://folvant.space.

Build before starting the server or running the full application test suite. Generated contracts, browser bundles, and embedded assets are excluded from Git and recreated by the build. Rebuild after source changes.

## Configuration

| Variable | Meaning |
| --- | --- |
| HOST / PORT | Listener; defaults to loopback on port 3140. |
| APP_ORIGIN | Exact browser-facing origin. |
| DATA_DIR | SQLite directory; defaults to data. |
| RH_RPC_URL | Optional dedicated basket-network reader. |
| ELYSIUM_RPC_URL | Optional Elysium reader; blank uses the public default. |
| FOLVANT_TOKEN_ADDRESS | Optional actual nonzero Elysium token address, after launch. |
| FOLVANT_MONTRA_URL | Optional actual Montra market URL, after launch. |

Copy .env.example to .env; never commit the runtime .env. RPC overrides stay server-side. No private key or seed phrase is required. InferHub is not used.

## Checks

~~~bash
npm run build
npm test
npm run test:release
~~~

GitHub Actions installs locked dependencies, builds, and runs application tests. Contract integration checks are separate and require local Anvil:

~~~bash
ANVIL_BIN=/absolute/path/anvil npm run test:contracts
~~~

Checks do not send funded trades or constitute an independent audit. [VALIDATION.md](VALIDATION.md) records packaged-release evidence. Hosted CI results exist only after the GitHub workflow runs.

## Vault workflow

1. Select components and initial weights.
2. Review vault deployment through your wallet. Deployment creates an empty vault and costs gas; it does not buy components.
3. Request fresh routes and review exact permissions. When validation passes, the existing batch path can combine component acquisition with minting; individual steps remain available.
4. Review redemption into underlying tokens, or a supported quoted redeem-and-sell path.

Fresh marks, exact allowances, account/network binding, decoded routes, simulations, and receipt-transfer verification apply. Approvals can require separate confirmations. A quote is not proof of a successful funded trade; interrupted activity remains explicit.

## Data and execution boundaries

- Reference marks come from canonical RH asset data with the token multiplier applied once. Missing/stale marks block dependent calculations.
- Historical mixes use verified dated underlying stock/ETF closes from post-no-preference/stocks on DoltHub, with split adjustments. They exclude dividends, fees, gas, and token multiplier effects and are not an issued vault's track record.
- Reference observations and actual vault ownership are separate. Complete historical cost basis, aggregate costs, and unrealized P&L are not implemented.
- Public RPC and quote services can be unavailable or restricted. Configuration does not guarantee liquidity or execution.
- Paid upstream HSET APIs, automatic order services, and rewards are not active FOLVANT products. Retained modules do not establish a running service.

No funded FOLVANT transaction or token launch is claimed by this package. Upstream receipts belong to the upstream project. See [NOTICE.md](NOTICE.md) and [FEATURE-INVENTORY.md](FEATURE-INVENTORY.md).

## Repository map

| Path | Contents |
| --- | --- |
| client/, web/ | Workspace UI, wallet flow, local assets, and fonts. |
| contracts/, shared/ | Vault/router contracts and shared validation/calculation code. |
| worker/, api/, server.mjs | Read APIs, hosting adapters, and Node server. |
| server/, db/, drizzle/ | SQLite adapter, schema, and additive migrations. |
| fixtures/, tests/ | Bootstrap data, recorded fixtures, and checks. |
| deploy/, scripts/ | Nginx example, compilers, build tools, and packaging. |
| docs/ | Architecture, deployment, and retained feature notes. |

## Deploy

The existing installation uses /project/folvant/folvant-mvp, PM2 folvant, port 3140, and the permanent updater /project/folvant/update-folvant.sh. Follow [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) to package a checkout for that updater.

Publishing this repository does not deploy the website or modify the VPS. Routine updates retain .env, database, uploads, and .local.

## Contributing and provenance

Read [CONTRIBUTING.md](CONTRIBUTING.md). FOLVANT adapts the public [Hoodset application](https://github.com/hoodset/hoodset-app) with its own branding/UI, a Node/VPS adapter, and separate Elysium project configuration. Original contract identifiers and runtime pins remain inspectable.

No repository-wide license was present in the imported upstream snapshot; this package does not grant a new blanket license to that material. Applicable notices remain in [NOTICE.md](NOTICE.md). Data/adaptations retain CC BY-SA 4.0; fonts and dependencies retain their licenses.
