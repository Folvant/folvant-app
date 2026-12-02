# Repository source package verification

Application version: 1.0.12. Prepared for Folvant/folvant-app.

- Started with the exact delivered VPS source, excluding runtime secrets/state and generated build output. Application, contracts, fixtures and network code are unchanged.
- Wrote a project-specific root README, banner asset, architecture/deployment guide, and build-before-test workflow.
- Corrected the runtime data ignore rule to /data/ so public web/data source notices and configuration remain versioned.
- A fresh npm ci completed; npm run build passed; all 274 application tests passed. No Anvil integration suite or funded trade was run for this documentation/package task.
- Publication material contains only versioned public source files. No runtime .env, database, uploads, node_modules, private deployment metadata or Git credentials are included.
- GitHub account authentication and actual publication are separate from this local verification. No hosted CI pass or successful remote push is claimed by this preparation record.
