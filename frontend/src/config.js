// Detect if running in GitHub Codespaces
const isCodespaces = process.env.CODESPACES === 'true';

// Get the backend URL based on environment
const getBackendUrl = () => {
  if (isCodespaces) {
    // In Codespaces, use the forwarded port
    return `${window.location.protocol}//${window.location.hostname}-8080.${window.location.host}`;
  }
  // Local development
  return 'http://localhost:8080';
};

export const API_BASE_URL = getBackendUrl();
