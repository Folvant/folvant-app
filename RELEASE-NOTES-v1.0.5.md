# FOLVANT 1.0.5 — Elysium mainnet network migration

- Active wallet/read network: Elysium Kinetiq 99901, HYPE gas. Health and API status report the same identity.
- Same-origin read-only RPC checks the upstream chain before reads. Wrong networks and write requests are rejected. RPC errors identify Elysium and never expose provider credentials.
- Data & Network, native portfolio balance, wallet add/switch, diagnostics and metadata use Elysium. The sidebar network badge remains removed and the v1.0.4 artwork is preserved.
- Builder drafts and historical comparisons remain usable. Saved RH vault addresses and activity remain saved but are not represented as Elysium holdings.
- Prior RH financial integrations are not usable on Elysium. Stock Token assets, pricing, basket contracts and swap routes require verified Elysium deployments before funded execution can be enabled. This release deploys no token or contract and requests no wallet signatures.

## VPS update

Upload FOLVANT-v1.0.5-VPS.zip to /project/folvant/ and run:

```bash
bash /project/folvant/update-folvant.sh /project/folvant/FOLVANT-v1.0.5-VPS.zip
curl -fsS https://folvant.space/api/health
curl -fsS https://folvant.space/api/network-check
```

No new mandatory environment variables or database migrations. The original updater preserves .env, database, uploads and local runtime state; it backs up the previous app and rolls back on startup failure. Health confirms the app process/database, while network-check separately verifies RPC identity.

ELYSIUM_RPC_URL is optional. Missing/blank uses https://rpc.elysium.kinetiq.xyz. Existing RH_RPC_URL is ignored. If the public RPC is unavailable from the VPS, set ELYSIUM_RPC_URL to an authorized Elysium mainnet provider and restart with `pm2 restart folvant --update-env` (then `pm2 save`). Keep credentials server-side.

Rollback: use the same updater with the retained FOLVANT-v1.0.4-VPS.zip to restore that version and network implementation. The updater preserves application data on rollback too.
