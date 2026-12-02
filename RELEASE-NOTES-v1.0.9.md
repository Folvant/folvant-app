# FOLVANT 1.0.9

- Replaced the Discover basket illustration with a 1448 × 1086 high-resolution asset matching the supplied compact isometric reference. NVDA, AMD and AVGO labels are fully visible; the AMD label sits above the foreground block.
- Removed the illustration opacity reduction and reserved separate space for metadata, symbol chips and the existing basket caption. The image keeps its proportions without cropping at desktop and mobile sizes. The versioned asset URL prevents reuse of the previous cached artwork.
- No changes to financial calculations, price/history data, network configuration, contracts, storage keys, user records or other features. Includes all v1.0.8 changes.

## Update

Upload FOLVANT-v1.0.9-VPS.zip to /project/folvant/ and run:

```bash
bash /project/folvant/update-folvant.sh '/project/folvant/FOLVANT-v1.0.9-VPS.zip'
curl -fsS https://folvant.space/api/health
```

Reuse the original updater. No environment variables or database migrations were added. Existing .env, database, uploads and .local are preserved by the updater. Refresh the browser after installation.
