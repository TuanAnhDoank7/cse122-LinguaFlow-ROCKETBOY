/**
 * LinguaFlow - Tầng giao tiếp Mock API (JSON Server / LocalStorage)
 */

const API_BASE_URL = 'http://localhost:3000';

export async function fetchResource(endpoint) {
  const response = await fetch(`${API_BASE_URL}/${endpoint}`);
  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }
  return response.json();
}
