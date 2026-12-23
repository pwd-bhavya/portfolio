import Keycloak from 'keycloak-js';

const url = import.meta.env.VITE_KEYCLOAK_URL;
const realm = import.meta.env.VITE_KEYCLOAK_REALM || 'devops-lab';
const clientId = import.meta.env.VITE_KEYCLOAK_CLIENT_ID || 'devops-app';

export const keycloakConfigured = Boolean(url && url.startsWith('https://') && !url.includes('your-domain.example'));

export const keycloak = keycloakConfigured
  ? new Keycloak({ url, realm, clientId })
  : null;
