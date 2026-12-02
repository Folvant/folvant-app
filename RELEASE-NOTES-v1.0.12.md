# FOLVANT 1.0.12

- Replaced the shared footer Upstream source link with GitHub / Folvant, pointing to the exact owner-supplied URL https://github.com/Folvant. Opens a new tab with noopener noreferrer.
- Other source/provenance notices and contract/source inspection links remain unchanged. Includes the v1.0.10 Wallet network row removal and v1.0.11 HYPE for gas display.
- No changes to networks, balances, financial execution, historical data, stored records, uploads or other features.

## Update

Upload FOLVANT-v1.0.12-VPS.zip to /project/folvant/ and run:

```bash
bash /project/folvant/update-folvant.sh '/project/folvant/FOLVANT-v1.0.12-VPS.zip'
curl -fsS https://folvant.space/api/health
```

Reuse the original updater. No new environment variables or database migrations. Existing .env, database, uploads and .local are retained. Refresh the browser after successful installation.
