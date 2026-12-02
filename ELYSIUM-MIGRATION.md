# Project-token launch, independent from basket execution

FOLVANT 1.0.6 configures the project token for Elysium Kinetiq 99901 (0x1863d), HYPE gas, with a Montra launch link. It does not migrate the existing basket contracts off Robinhood Chain 4663. Project tokens, basket shares and Stock Tokens are separate assets.

The v1.0.5 gate replacing the basket workspace is removed. Original basket reads, price data, vault deployment/funding/mint, redemption/sell, catalogue, history, drafts and portfolio paths are retained. Existing chain IDs in those paths are deliberate validation boundaries, not stale branding.

## Connections

- RH_RPC_URL: existing basket reader on chain 4663; the default is the original public Robinhood RPC.
- ELYSIUM_RPC_URL: optional server-side reader for the Elysium project token; blank uses https://rpc.elysium.kinetiq.xyz. Errors stay in the project panel and do not disable the basket APIs.
- /api/project/rpc: read-only Elysium proxy. /api/rpc remains the basket proxy.
- The Montra wallet RPC is https://rpc.montramarkets.xyz, chain 99901 / HYPE. Per Montra's docs, it forwards only supported Montra transactions. It is never used for the app's basket execution. The app offers Elysium add/switch without signing anything; complete the actual launch connection and transaction on Montra.

## After launching

Set FOLVANT_TOKEN_ADDRESS to the actual nonzero Elysium contract address, and optionally FOLVANT_MONTRA_URL to the actual market link on https://montramarkets.xyz/. Then restart PM2 with updated environment. The app does not guess a CA or claim verification from configuration alone. There is no server wallet key.

The current app database and browser storage remain intact. No new migrations, ownership mapping or chain relabelling is performed. To move basket execution to Elysium in the future, real token deployments, contracts, pricing and execution/liquidity integrations must be separately implemented and tested; launching a project token alone does not do that.

Official sources checked 2 December 2026:
- https://montramarkets.xyz/docs/launching
- https://montramarkets.xyz/docs/elysium
- https://montramarkets.xyz/docs/rpc
- https://montramarkets.xyz/launch
