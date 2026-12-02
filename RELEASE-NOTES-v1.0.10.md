# FOLVANT 1.0.10

- Removed the Wallet network status row from the shared connection-check panel, including its Switch to RH mainnet / RH mainnet / Not connected display value. All pages using the shared panel receive the same presentation change.
- Wallet chain validation and the existing network-switch action remain in place. No changes to RPC configuration, financial execution, contracts, stored records, history data, uploads or other features. Includes the v1.0.9 artwork improvement.

## Update

Upload FOLVANT-v1.0.10-VPS.zip to /project/folvant/ and run:

```bash
bash /project/folvant/update-folvant.sh '/project/folvant/FOLVANT-v1.0.10-VPS.zip'
curl -fsS https://folvant.space/api/health
```

Reuse the original updater. No new .env variables or database migrations. Existing .env, database, uploads and .local are retained with the updater's normal backup/rollback. Refresh the browser after installation.
