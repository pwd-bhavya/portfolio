# Bhavya DevOps Portfolio + Keycloak demo

A React + Vite portfolio with a public profile, interactive CI/CD simulation, and optional Keycloak OpenID Connect login.

## 1. Run locally

```bash
npm install
cp .env.example .env
npm run dev
```

Open the local Vite URL (normally `http://localhost:5173`). The public portfolio and CI/CD demo work before Keycloak is configured.

## 2. Keycloak client configuration

Use the `devops-lab` realm and create an OpenID Connect client:

- Client ID: `devops-app`
- Client authentication: OFF (public client)
- Standard flow: ON
- Direct access grants: OFF
- Implicit flow: OFF
- Service account roles: OFF
- PKCE: S256

For local development, set these client URLs:

- Valid redirect URIs: `http://localhost:5173/*`
- Valid post logout redirect URIs: `http://localhost:5173/*`
- Web origins: `http://localhost:5173`

For the production portfolio, add the exact HTTPS origin and redirect URI for `https://www.bhavyabagra.site` as well. Avoid broad wildcard origins.

## 3. Important: Keycloak must use HTTPS

The current lab exposes Keycloak through an HTTP NodePort. Do not point this HTTPS portfolio at that HTTP endpoint: browsers may block the request as mixed content, and credentials/tokens must not travel over plain HTTP.

Before enabling production login, expose Keycloak on a real HTTPS URL (recommended example: `https://auth.bhavyabagra.site`) using a DNS record you control and a TLS-enabled Ingress/reverse proxy. Configure Keycloak's public hostname and proxy settings correctly. Do not use the example hostname until DNS and TLS are actually configured.

After HTTPS is ready, copy `.env.example` to `.env` and set:

```env
VITE_KEYCLOAK_URL=https://auth.bhavyabagra.site
VITE_KEYCLOAK_REALM=devops-lab
VITE_KEYCLOAK_CLIENT_ID=devops-app
```

The URL above is an example target, not a verified live endpoint.

## 4. Build and deploy

```bash
npm run build
```

Vite writes the production site to `dist/`. Deploy the contents of `dist/` to your existing static hosting provider. Configure the host to serve `index.html` for the root path. Keep `.env` out of Git if it contains environment-specific settings; Vite variables are bundled into the frontend, so never put client secrets or passwords there.

## 5. Realm roles

The UI reads realm roles from the Keycloak token and shows them after login. For the admin demo, create a realm role named `portfolio-admin` and assign it to a test user. This frontend display is a demonstration only; enforce authorization for sensitive data/actions on a trusted backend too.

## Security notes

- This is a browser public client: never create or embed a client secret in this frontend.
- Use Authorization Code Flow with PKCE S256.
- Keep the public portfolio accessible without login; only the identity demo/protected section requires authentication.
- Do not expose the Keycloak admin console publicly without appropriate access controls.
