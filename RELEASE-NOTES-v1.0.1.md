# FOLVANT 1.0.1 — original logo, source transport and X

Completed:
- Original supplied FO logo in the sidebar and favicon; no approximation of the mark.
- X https://x.com/UseFolvant in sidebar/footer and social metadata.
- Browser RPC reads routed through the same origin instead of a direct third-party browser connection.
- Limited retries and source-specific connection errors. Temporary source failures and concurrent price refreshes are handled without removing freshness, chain, allowance, calldata or receipt checks.

Pending: full Elysium Kinetiq migration (99901 / HYPE). The original active financial integration remains on 4663 until Elysium RPC, Stock Token deployments, settlement and execution contracts can be verified. It has not been relabelled as Elysium. See ELYSIUM-MIGRATION.md for the concrete blockers and read-only preflight.

## Install with the original updater

Upload FOLVANT-v1.0.1-VPS.zip via SFTP to /project/folvant/, then run as ubuntu:

```bash
bash /project/folvant/update-folvant.sh /project/folvant/FOLVANT-v1.0.1-VPS.zip
curl -fsS http://127.0.0.1:3140/api/health
curl -fsS https://folvant.space/api/status
```

Health should show version 1.0.1. Status should show rpcTransport: same-origin and a server proxy as the RPC provider. Reload the browser after the update. No Nginx/Certbot change or .env migration is needed for this release; the existing APP_ORIGIN=https://folvant.space and RH_RPC_URL are retained. Database migrations and financial contracts are unchanged. The existing updater retains a pre-update backup and restores it if the new application fails its health check.

No new updater file is needed. ELYSIUM_RPC_URL is optional for the included preflight script only; setting it does not switch active funds or contracts to a different chain. No private keys or seed phrases are needed.
