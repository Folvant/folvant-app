# FOLVANT 1.0.6 — retain the basket workspace; prepare the project token for Montra

## Scope

Project token: Elysium Kinetiq 99901 / HYPE, launch via https://montramarkets.xyz/launch. Basket shares and Stock Tokens: existing Robinhood Chain 4663 / ETH integration. A project token is separate from vault shares and does not confer ownership of basket assets.

The v1.0.5 global Elysium execution gate is removed. The full v1.0.4 basket implementation is restored, including its wallet/contract/runtime/price/quote/receipt validations. All original navigation and data features remain, and the removed sidebar badge stays absent. The new Project Token page and Data & Network panel are additive. The project token module does not send a transaction or store/modify basket data. Launch happens externally through the user's Montra wallet flow.

## Preservation

No new schema or migration. The localStorage key folvant-live-v1 and associated encrypted/history/scenario keys are unchanged. No browser storage is cleared. Saved drafts, watchlists, vault addresses and transactions remain associated with their original chain. Server runtime .env, database, uploads and .local are preserved by the initial updater. Existing migration files and financial modules match v1.0.4.

The original updater makes its normal backup and rolls back on startup failure. No new updater or manual extraction/build/restart is needed for this release.

## Install

Upload FOLVANT-v1.0.6-VPS.zip to /project/folvant/ and run:

```bash
bash /project/folvant/update-folvant.sh /project/folvant/FOLVANT-v1.0.6-VPS.zip
curl -fsS https://folvant.space/api/health
curl -fsS https://folvant.space/api/project/status
curl -fsS https://folvant.space/api/status
```

Expected: app version 1.0.6, projectChainId 99901 / HYPE and basketChainId 4663 / ETH. Basket status chainId remains 4663 by design. Check the Elysium read connection separately:

```bash
curl -fsS https://folvant.space/api/network-check
```

RH_RPC_URL stays in use for baskets. ELYSIUM_RPC_URL is optional and defaults to the public Elysium reader. The Montra-specific wallet connection is offered when adding Elysium for the project-token context; Montra's own site handles its launch transaction connection. The app never forwards basket transactions to Montra's RPC.

Optional after launch: set FOLVANT_TOKEN_ADDRESS to the actual Elysium token address and FOLVANT_MONTRA_URL to its actual HTTPS market URL on montramarkets.xyz, then restart `pm2 restart folvant --update-env` and `pm2 save`. A configured address is displayed as configuration, not as independent verification. No private key is needed on the server.

If rolling back is necessary, run the same updater with the retained v1.0.4 ZIP and its actual full filename. Do not restore v1.0.5 if the goal is retaining the original basket execution paths.

## Verification limits

The release does not launch or deploy a project token, migrate contracts, bridge assets, fund liquidity, or perform funded trades. Restoring the original flows does not guarantee an upstream quote, liquidity or issuer access at every moment. Reported checks distinguish unit/integration/browser verification from funded execution.
