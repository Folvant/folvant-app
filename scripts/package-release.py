#!/usr/bin/env python3
"""Package the exact release source and built assets without runtime secrets."""
import pathlib,json,hashlib,zipfile,sys
app=pathlib.Path(__file__).resolve().parents[1]
meta=json.loads((app/'release.json').read_text())
output=pathlib.Path(sys.argv[1]).resolve() if len(sys.argv)>1 else app.parent/('FOLVANT-v'+meta['version']+'-VPS.zip')
for required in ['dist/server/index.js','web/live.bundle.js','web/chain/vault.json','package-lock.json','.env.example']:
 if not (app/required).is_file():raise SystemExit('Build first; missing '+required)
excluded={'.git','.generated','.openai','.vercel','.codex','node_modules','.local','data-runtime','uploads','artifacts','.cache'}
def eligible(f):
 rel=f.relative_to(app)
 if any(x in excluded for x in rel.parts):return False
 if rel.parts[0]=='data':return False
 if f.name.startswith('.env') and f.name!='.env.example':return False
 if f.name=='release-integrity.json' or f.suffix in ['.sqlite','.db','.log','.zip']:return False
 return True
files=sorted(f for f in app.rglob('*') if f.is_file() and eligible(f))
manifest={str(f.relative_to(app)):hashlib.sha256(f.read_bytes()).hexdigest() for f in files}
(app/'release-integrity.json').write_text(json.dumps(manifest,indent=2)+'\n')
output.parent.mkdir(parents=True,exist_ok=True)
with zipfile.ZipFile(output,'w',zipfile.ZIP_DEFLATED,compresslevel=9) as z:
 for f in files+[app/'release-integrity.json']:z.write(f,'folvant-mvp/'+str(f.relative_to(app)))
print(json.dumps({'archive':str(output),'files':len(files)+1,'bytes':output.stat().st_size,'sha256':hashlib.sha256(output.read_bytes()).hexdigest()}))
