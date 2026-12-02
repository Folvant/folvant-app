# FOLVANT 1.0.8

- Discover starts with US Equity ETF Mix, the green/purple layered ETF icon, and matching reference-template details. The standard composition is SPY 50% / QQQ 50%. Existing customized mixes, saved drafts and watchlists are retained; AI Compute Hardware remains selectable.
- Refreshed and independently ingested a revision-pinned DoltHub source snapshot through the completed US session of 1 December 2026. The standard mix's calculated 1Y price return is +8.60% over 1 December 2025 to 1 December 2026. No percentage or date is hardcoded into the displayed performance. Calculations exclude dividends, execution costs, gas and token multipliers; they are not actual vault performance.
- Fixed a freshness bug where a cache checked shortly before New York midnight could remain 'fresh' across the new day while excluding the newly completed session. Cache TTL is one hour with date-rollover invalidation, and public pages refresh history hourly. A newer verified bundled snapshot advances only the derived cache; original source provenance and unrelated database rows remain.
- Source failures do not invent a new date or return. The last verified dated series remains visible where a complete window is available.
- Includes the requested v1.0.7 cosmetic removals: Project Token navigation item, Basket Network card, and Chain/Gas currency rows in Connections. Backend project-token configuration and transaction checks are preserved.

## Update

Upload FOLVANT-v1.0.8-VPS.zip to /project/folvant/ and run:

```bash
bash /project/folvant/update-folvant.sh /project/folvant/FOLVANT-v1.0.8-VPS.zip
curl -fsS https://folvant.space/api/health
```

No .env changes, schema migrations, manual extraction or new updater. The existing updater preserves runtime .env, database, uploads and .local, creates its normal backup and rolls back on startup failure. Browser storage keys remain unchanged. Refresh the browser after successful installation.

No token launch, wallet signature, approval, funding or onchain trade was performed for this release.
