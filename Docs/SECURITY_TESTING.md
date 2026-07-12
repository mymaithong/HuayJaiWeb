# Web Security Headers and Dependency Testing

Process: `WEB-01-06`

## What is enforced

Firebase Hosting configuration in `firebase.json` serves only `dist/`, rewrites SPA routes to `index.html`, prevents the HTML shell from being cached, and applies long immutable caching only to hashed assets.

Every Hosting response receives:

- CSP with `default-src 'self'`, no inline/eval script, no objects, and no framing;
- Firebase API/Functions connections limited to HTTPS/WSS origins required by the client;
- reCAPTCHA frame/script origins reserved for the later App Check work (`WEB-01-05`);
- MIME sniffing, framing, referrer, browser capability, opener, and resource isolation headers.

The configuration does not deploy Hosting or select a Firebase project. `.firebaserc` is intentionally absent until staging/production ownership is approved.

## Local verification

Use Node 20.19+ (Node 22/24 recommended):

```bash
cd /Users/touch/Projects/HuayJaiWeb
npm install
npm run check
npm run check:security
npm run sync:check
```

`check:headers` parses `firebase.json` and rejects missing baseline headers, unsafe CSP script directives, missing SPA rewrite, or incorrect Hosting output. `check:secrets` scans source files for private-key and service-account JSON markers while excluding dependencies/build output. `npm audit --audit-level=high` fails on high/critical dependency findings.

## Emulator/preview verification before release

After a staging Firebase project and Hosting target are approved:

```bash
npm run build
firebase emulators:start --only hosting
curl -I http://127.0.0.1:5000/
```

Confirm the listed headers are present, login/list calls are not blocked by CSP, browser console has no unexpected CSP violation, direct navigation to an SPA route returns `index.html`, and `/assets/*` uses immutable caching. Repeat on a Firebase preview channel before production.

## Updating the allowlist

Do not add `*`, `unsafe-inline`, or `unsafe-eval` to make an error disappear. Identify the exact Firebase/App Check endpoint, add the narrowest HTTPS origin, update `validate_security_headers.mjs` when the invariant changes, and record the reason/deploy impact in the checklist change log.

## Deploy and cost impact

- Web deploy: required for headers to take effect, but not performed in this case.
- Functions/App/Firestore rules/indexes deploy: not required.
- Cost: local checks have no Firebase/GCP cost. Future Hosting traffic follows Firebase Hosting bandwidth/storage pricing; headers themselves add negligible response bytes and no Firestore reads/writes.
