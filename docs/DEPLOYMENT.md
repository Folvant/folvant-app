# Deploy from GitHub source

Version **1.0.12**, domain **folvant.space**, PM2 **folvant**, loopback port **3140**, Node.js **24.x**.

## Existing Ubuntu / Termius installation

Build in a separate checkout. Keep the live application and runtime files in their existing locations.

~~~bash
cd /home/ubuntu
git clone https://github.com/Folvant/folvant-app.git folvant-build
cd /home/ubuntu/folvant-build
npm ci
npm run build
npm test
python3 scripts/package-release.py /home/ubuntu/FOLVANT-v1.0.12-GitHub-VPS.zip
~~~

The packager creates one folvant-mvp/ root and its integrity manifest. Use the existing updater as ubuntu:

~~~bash
bash /project/folvant/update-folvant.sh '/home/ubuntu/FOLVANT-v1.0.12-GitHub-VPS.zip'
curl -fsS https://folvant.space/api/health
pm2 status folvant
~~~

The permanent updater is already installed outside the live app at /project/folvant/update-folvant.sh. A GitHub push does not replace it or deploy the VPS.

## Configuration and diagnostics

Keep existing Nginx/Certbot configuration. Live APP_ORIGIN is https://folvant.space. Publishing this repository introduces no new variable or migration.

~~~bash
pm2 logs folvant --lines 80
curl -fsS http://127.0.0.1:3140/api/health
curl -fsS https://folvant.space/api/project/status
curl -fsS https://folvant.space/api/status
sudo nginx -t
~~~

Project status uses Elysium 99901 / HYPE. Basket status remains 4663 / ETH. A HYPE display does not migrate basket contracts.

After intentionally editing the live .env:

~~~bash
pm2 restart folvant --update-env
pm2 save
~~~

For updates, build/package a later version in the separate checkout and pass its exact ZIP path to the same updater. It backs up and preserves .env, database, uploads and .local and checks startup. To restore a known prior application, give the updater its valid ZIP. Do not replace runtime data from a source checkout.

There is no automatic VPS deployment workflow. The older [full installation guide](../PANDUAN-VPS-ID.md) is retained; use the current domain, user, version and network split above when reading historical examples.
