# FOLVANT 1.0.12 verification

## Scope

The shared footer link now reads GitHub / Folvant and targets the exact owner-supplied URL https://github.com/Folvant. It opens a new tab with noopener noreferrer. This replaces only the former footer Upstream source anchor; code/provenance attribution and contract inspection links remain unchanged.

## Verification

- JavaScript syntax check and full production build passed; contract runtime hashes are unchanged.
- Both existing production release smoke checks passed.
- Actual browser preview confirmed the footer label and exact href on Discover and Data & Network. The link has target _blank and rel noopener noreferrer; the old Upstream source footer label is absent.
- Data & Network still displays HYPE for gas and the previously removed Wallet network status row remains absent.
- Compared with v1.0.11: workspace-ui.js differs by exactly one footer-anchor replacement. Financial/network/backend modules, runtime configuration, data fixtures, contracts, storage behavior and all other client sources remain unchanged. Release metadata/docs and generated bundles are regenerated.

## Limits and deployment

The GitHub destination was provided by the owner. Its profile contents/ownership were not independently verified; public web retrieval was unavailable. No GitHub account or repository was created or modified.

No new .env variables or database migrations. Reuse the original updater with FOLVANT-v1.0.12-VPS.zip; it preserves .env, database, uploads and .local and creates the normal backup. This workspace has not installed v1.0.12 on the user's VPS. No wallet transactions or signatures were performed.

---

## Previous release verification

# FOLVANT 1.0.11 verification

## Scope and balance source

The shared connection panel now renders HYPE for gas, sourcing the amount only from the existing verified Elysium project-network model. It requires a connected account matching the verified model, with no refresh in progress. Otherwise it displays Not read. Stored basket ETH remains separate and is not relabeled or used for HYPE readiness.

The existing Project Token panel's Check Elysium action performs the public read. This update does not add wallet switching, signing, automatic transactions or a new RPC endpoint.

## Verification

- Syntax check and full production build passed. Contract runtime hashes remain unchanged.
- 19 existing wallet, live-policy, review-refresh, project-network and project-network-server checks passed; 2 production release smoke checks passed.
- Exercised the actual shared connectionPanel function with six controlled balance/account scenarios: 1 HYPE alongside 9 ETH, verified zero HYPE, previous account, failed verification, loading and disconnected. It displayed the HYPE balance only when verified for the current account; all unavailable cases displayed Not read and basket ETH remained unchanged.
- Actual browser preview on Data & Network and My Portfolio showed HYPE for gas / Not read for a disconnected wallet, with no ETH for gas row and with the earlier Wallet network removal retained. No browser wallet was connected for this check.
- Network, backend, project-RPC identity validation, financial modules, contracts, fixtures, storage keys and other page source are byte-identical to v1.0.10. Changes are confined to the shared panel display source and release metadata/documentation/generated bundles.

## Deployment limits

No new .env variables or schema migrations. Reuse the original external updater, which preserves .env, database, uploads and .local and creates a backup. This workspace has not installed v1.0.11 on the user's VPS. No funded transaction or wallet signature was performed. Positive-balance display was checked with controlled values, not a live connected wallet.

---

## Previous release verification

# FOLVANT 1.0.10 verification

## Scope

Removed exactly one Wallet network display row from connectionPanel() in client/live.js. This removes its RH mainnet / 4663, Switch to RH mainnet, or Not connected status text from the shared row without changing the separate wallet controls or transaction guards. The shared component is used on Data & Network, Portfolio and other existing screens.

## Checks

- JavaScript syntax check and full production build passed, including unchanged contract runtime hashes.
- 18 existing wallet, live-policy, review-refresh and project-network regression checks passed. Production release smoke checks passed (2 tests).
- Browser review of the actual production preview at #data and #portfolio confirmed the Wallet network row is absent. The remaining Official assets, Price marks, Wallet, ETH for gas and USDG for purchases rows render, and the Portfolio review reached 17 canonical assets and 17/17 fresh marks. Navigation remained functional.
- Compared with v1.0.9: the client source change is exactly removal of the requested row. Runtime/network/financial/data sources and contract artifacts remain unchanged. Only release metadata/documentation and generated bundles are updated alongside that row.

## Deployment limits

No new environment variables or database migrations. The original external updater is reused with FOLVANT-v1.0.10-VPS.zip; it preserves .env, database, uploads and .local and creates the normal backup. This workspace has not installed this release on the user's VPS. No wallet connection, signature or onchain transaction was performed during verification.

---

## Previous release verification

# FOLVANT 1.0.9 verification — 2 December 2026

## Scope

Discover hero artwork only: high-resolution 1448 × 1086 PNG with readable NVDA, AMD and AVGO front labels, no AMD occlusion, full opacity, proportional containment and separate metadata/chip/caption space. The asset uses a new versioned URL. Original SVG is retained for compatibility but is no longer used by this hero.

## Verification

- Production build passed, including unchanged contract runtime hashes. Existing release smoke checks passed: 2 tests, 0 failures.
- Actual browser preview loaded the production image at its full natural resolution of 1448 × 1086 with opacity 1 and object-fit contain. Visually confirmed all three labels are fully visible and neither the image, metadata, symbol chips nor caption overlap at the observed desktop width of 1363px.
- Existing responsive styles remain in place with image dimensions derived from the panel and reserved bottom space. A separate emulated phone viewport was not available in this review; no mobile-browser verification is claimed.
- Compared source with the v1.0.8 release. Changes are confined to hero markup, illustration CSS, the new asset, release metadata and documentation, plus regenerated production bundles. All network modules, financial/execution modules, historical data, contracts, saved-state code and updater remain unchanged.

## Deployment and data

No new .env variables or migrations. Use the original external updater, which retains the runtime .env, database, uploads and .local and creates a backup. This workspace has not installed v1.0.9 on the user's VPS. No wallet signatures or transactions were performed.

---

## Previous release verification

# FOLVANT 1.0.8 verification — 2 December 2026

## Changes and source evidence

- The live VPS reported v1.0.7 before this release. Its history snapshot had been checked at 2026-12-02T04:07:18.490Z (still 1 December in New York) and ended at 30 November. At 07:48Z it remained within the former six-hour TTL, despite a new New York date and a newly completed session becoming eligible. This reproduces the freshness defect.
- Queried the original DoltHub source and then ingested the complete revision-pinned source through the app's normal license, identity, corporate-action and price-row validators. New revision: hnqbl1bi26ik41tfa7t0ulp1b09p7352; checked at 2026-12-02T07:53:24.685Z; complete coverage for all 17 symbols through 1 December 2026. No unfinished 2 December bar is included.
- Standard US Equity ETF Mix is SPY 50% / QQQ 50%. Completed closes: SPY 680.27 on 2025-12-01 and 739.05 on 2026-12-01; QQQ 617.17 and 670.01 on those dates. Fixed starting quantities give a rounded +8.60% 1Y price return. This is calculated at runtime, not a hardcoded label. It excludes dividends, fees, gas and token multiplier effects and is not issued-vault performance.
- Discover spotlight and reference-template details start with US Equity ETF Mix and the existing market-core layered ETF icon. Existing customized mixes are retained and the AI hardware theme remains available.

## Verification

- Full production build passed. Application regression checks: 274 passed, 0 failed. New tests cover a New York rollover within a sub-hour cache, a failed rollover refresh retaining its actual dated data, and promotion of a newer verified release snapshot without changing unrelated stored database rows. Existing history/provenance, finance, wallet, persistence and project/basket separation checks remain.
- Corrected a previous provenance-test assumption that all dates in an updated bootstrap share a single revision. The strengthened check now requires refreshed dates to use the current revision while retaining each untouched date's existing provenance. Production provenance validation was not weakened.
- Browser QA of the actual production build showed US EQUITY ETF MIX, +8.60%, Historical mix / Dec 1, 2026, and /assets/baskets/market-core.png in the spotlight. The matching reference-template panel showed the same dated window and return. Its SPY comparison used identical completed sessions.
- Visual inspection confirmed the headline/icon/percentage fit without overlap. Original logo, large generic basket illustration, navigation, saved watchlist, and 17/17 fresh token marks remained. The requested Project Token sidebar entry was absent. The earlier Basket Network card and Chain/Gas currency row removals are included in source.

## Operational limits

No new environment variables or migrations. Runtime .env, user database records, uploads, .local and existing browser storage keys are retained. Only the derived historical-price cache may advance to a newer validated snapshot. Source failures keep the last verified date, and incomplete/stale windows follow the existing availability rules. Cache checks are hourly and on a New York date rollover; open public pages refresh hourly and encrypted routes remain exempt.

The original updater is reused with FOLVANT-v1.0.8-VPS.zip. This workspace has not installed the update on the user's VPS. No wallet signing, token launch, funded trade, approval, mint or redemption was performed.

---

## Historical verification (previous releases; not current deployment claims)

# FOLVANT 1.0.6 verification — 2 December 2026

## Current scope and baseline

The user's live folvant.space health/status returned v1.0.4 / basket chain 4663 before this change. The user's clarified goal is an Elysium/HYPE project-token launch on Montra while retaining all existing data/features. This release is based on the full v1.0.4 workspace; it removes v1.0.5's global Elysium integration gate. It does not migrate basket contracts or claim a project token is launched.

## Verification performed

- Full production build passed. Retained Solidity runtime hashes match v1.0.4. The original finance, funding, liquidation, atomic basket, transaction, encrypted-draft, assets, catalogue and RPC policy modules remain byte-identical to v1.0.4. The original wallet validation, native/token balance reader, vault reader, browser storage key and database migration files are unchanged.
- Application checks: 271 passed, zero failed. Existing v1.0.4 regression checks remain, including production release smoke checks. New checks cover separate project/basket API routing, Elysium wallet add/switch through Montra's documented connection, denied/wrong-chain project RPC, read-only RPC policy, no configured-address verification claim, unsafe market URL rejection and stale-wallet HYPE balance rejection without modifying basket state.
- A production-server integration test used separate controlled RPC servers (99901 and 4663). Reads reached the correct server, and failure/wrong-chain responses on Elysium did not disable the original basket status/RPC. A pre-existing SQLite row remained intact after startup and shutdown. This tests the app runtime; it does not pretend to be a remote PM2/updater run.
- Browser QA of the actual production build: Data & Network kept the original source health, connections, historical data, contract details and token price table, with the additive project-token panel. Project Token showed Elysium 99901/HYPE and linked to https://montramarkets.xyz/launch with no invented CA.
- The token market displayed 17/17 fresh marks and BUY/SELL controls. The original portfolio tabs (Basket shares, Stock Tokens, Pending exits, Activity), builder/deployment controls, draft FOLVANT Chips with NVDA 45% / AMD 30% / AVGO 25%, and saved AI Compute Hardware watchlist entry remained visible. Community Baskets displayed the original catalogue/list-vault flow. No universal integration-pending screen replaced these pages.
- The removed sidebar network badge stayed absent. Original logo, basket illustration and @UseFolvant links remain. Browser QA did not edit the existing saved composition or connect a wallet.

## Preservation and limits

No new migrations, storage-key changes, clear/reset operations or bundled runtime database were introduced. The existing updater's normal .env/database/uploads/.local preservation, backup and rollback behavior is reused. This workspace cannot certify every record on the remote VPS; the update has not been installed there by the agent.

A Montra launch is an external wallet transaction. No token deployment, launch, approval, funding, bridging, swap, mint or redemption was performed. Browser controls and regression checks do not establish funded execution, permanent provider availability, issuer access or liquidity. Existing upstream paid HSET services remain excluded as in v1.0.4.

Official Montra launch/network/RPC docs were read to distinguish the project-token launch from the app's basket execution. Montra's transaction RPC is documented as limited to supported Montra operations and is not used for basket execution.

---

## Historical verification from earlier releases (not current deployment claims)

# FOLVANT 1.0.4 verification — 2 December 2026

- Scope: restored v1.0.1 base, with the requested sidebar network badge removed from the live workspace and paper shell. Network and financial validation code is unchanged.
- Full production build succeeded. Solidity runtime hashes match the unchanged v1.0.1 contracts.
- Existing release smoke checks: 2 passed, 0 failed. Covers the running production server, metadata, original logo, X link, RPC origin rejection and honest allocation review.
- Browser QA: root workspace rendered; sidebar network badge count was zero, sidebar contained none of the removed network/gas labels, and the @UseFolvant link remained present.
- No funded trades, wallet signing, or live VPS deployment were performed for this cosmetic release. This verification does not establish upstream quote or RPC availability.
- No new configuration or migrations. Use the original updater; it preserves runtime configuration, database and uploads.

---

## Historical verification from v1.0.1 (not rerun in full for this release)

# FOLVANT 1.0.1 verification — 1 December 2026

## Changes verified for this release

- Recovered the exact original 1.0.0 release and retained its data layout, PM2 process, port 3140, updater schema and financial validations.
- Build succeeded with Node 24.22.3 and solc 0.8.39. Solidity source and vault/router runtime hashes are unchanged.
- Application tests: 265 passed, zero failed. New tests cover transient transport failure/recovery, explicit error source, no automatic retry of publication writes or HTTP 403, bounded retries for upstream 429/5xx, deduplication of concurrent price requests, read-only RPC policy, actual logo bytes/MIME, X metadata/link, and rejection of wrong-chain Elysium RPCs.
- Production observation before the patch: /api/status used 'Public / direct browser'; /api/assets and /api/prices succeeded with 17 assets. A direct public RH RPC request from the execution environment returned HTTP 403, while the existing VPS /api/rpc returned HTTP 200 and chain 4663. The specific source of every intermittent failure on the user's own browser cannot be proven from the screenshot alone.
- Corrective change: browser chain reads always use the same-origin /api/rpc endpoint. Upstream retries remain limited to transient read failures; 403 is not retried. Identical concurrent price reads share one upstream request. Price-request deadlines fit within the browser timeout. No stale or missing price is fabricated or reclassified as fresh.
- Browser QA on the patched build: the supplied original logo appeared, both X links pointed to https://x.com/UseFolvant, and initial load plus an explicit Refresh sources cycle completed with 17/17 fresh marks and no warning banner. QA used the already-live FOLVANT read-only RPC endpoint as the local server's upstream; no wallet was connected and no signing or transactions occurred.
- The uploaded logo is copied byte-for-byte into web/assets/brand/folvant-original.webp; padding is cropped only by CSS layout. No substitute symbol is used. The favicon embeds this same image. WEBP is served as image/webp.

## Elysium status

Elysium Kinetiq 99901 / HYPE is the confirmed migration target, but is NOT activated in this reliability release. The original router contract explicitly requires 4663; the original RH token and settlement addresses are not Elysium deployments. An authorized Elysium RPC and reviewed asset/settlement/router integration are still required. The public advertised Elysium RPC returned HTTP 403 during the read-only preflight. The included checker rejects wrong networks and never claims token verification. See ELYSIUM-MIGRATION.md.

## Scope and limits

265 tests and browser QA do not establish funded trade success. No approvals, deployment, asset bridge, wallet signing, funded swap/mint/redemption or Elysium activation was performed. The actual deployed VPS is still 1.0.0 until the user runs the existing updater with this ZIP. No new updater is required. Database, .env, uploaded data, existing RPC settings and APP_ORIGIN are preserved by that updater.

The 24 local-EVM vault/router tests from 1.0.0 are prior evidence for the unchanged Solidity; they were not rerun for this frontend/transport patch. Actual PM2 on the user's VPS was already observed online with a healthy database during the 1.0.0 deployment. The current execution environment still restricts native PM2 IPC, so PM2 behavior was not separately exercised here.
