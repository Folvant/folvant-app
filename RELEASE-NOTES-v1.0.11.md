# FOLVANT 1.0.11

- Changed the shared connection panel gas row to HYPE for gas.
- Its amount comes exclusively from the current account's verified Elysium project balance, read via the existing project/check endpoint. A disconnected wallet, unchecked/failed RPC, refresh in progress or previous wallet balance displays Not read. ETH stored for existing basket execution is never relabeled HYPE.
- Includes the v1.0.10 Wallet network display-row removal. Financial execution, RPC separation, saved records, history data and contract artifacts remain unchanged.

## Update

Upload FOLVANT-v1.0.11-VPS.zip to /project/folvant/ and run:

```bash
bash /project/folvant/update-folvant.sh '/project/folvant/FOLVANT-v1.0.11-VPS.zip'
curl -fsS https://folvant.space/api/health
```

Reuse the original updater. No new environment variables or database migrations. Existing .env, database, uploads and .local are preserved. After installation, refresh the browser. The existing Check Elysium action on Data & Network refreshes the HYPE amount for the connected wallet.
