# Architecture

The browser owns wallet interaction and signing. The server serves the built workspace, read-only APIs and catalogue/history persistence. It stores no wallet secrets and signs no transactions.

| Layer | Main files | Responsibility |
| --- | --- | --- |
| Browser | client/live.js, client/workspace-ui.js | Routing, wallet state, shared panels and rendering. |
| Project network | client/project-token-ui.js, worker/elysium.js, shared/network.js | Elysium 99901 identity, account-specific HYPE and Montra link. |
| Basket execution | client/finance.js, funding/liquidation/atomic modules, shared/openocean.js, shared/settlement.js | Canonical RH assets, review, simulation and settlement. |
| Data | worker/api.js, worker/open-history.js, fixtures/ | Validated asset/history reads, provenance and derived cache. |
| Node | server.mjs, server/, db/, drizzle/ | SQLite adapters, local hosting and additive schema setup. |

## API split

| Endpoint | Context |
| --- | --- |
| /api/health | App version/database readiness and both chain IDs. |
| /api/status, /api/rpc | Basket context, chain 4663. |
| /api/project/status | Project settings; configuration alone is not a verified launch. |
| /api/project/check, /api/network-check | Verify Elysium 99901 and optionally read public-account HYPE. |
| /api/project/rpc | Independent read-only Elysium proxy. |

Project APIs do not replace basket APIs. Wallet checks remain in the transaction layer even where a display row is hidden.

SQLite lives in DATA_DIR. Watchlists, ordinary drafts, known vaults and activity use browser-origin storage. Domain/device changes do not migrate that data. Shared draft payloads are encrypted; ordinary working drafts are not.

Generated files are recreated by npm run build. Runtime .env, databases, uploads and .local are excluded from this source package. Retained upstream feature notes describe their historical scope, not activation of excluded paid HSET services.
