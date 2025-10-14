import { buildApiBaseUrl } from './apiConfig.js';

const API_BASE_URL = buildApiBaseUrl('/api/meetings');

const defaultHeaders = {
  'Content-Type': 'application/json',
  Accept: 'application/json',
};

const handleResponse = async (response) => {
  if (!response.ok) {
    let message = `요청이 실패했습니다. (HTTP ${response.status})`;

    try {
      const errorBody = await response.json();
      if (errorBody?.message) {
        message = errorBody.message;
      }
    } catch {
      // ignore JSON parse error
    }

    const error = new Error(message);
    error.status = response.status;
    throw error;
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
};

export const meetingPublicApi = {
  async listActiveMeetings(signal) {
    const response = await fetch(`${API_BASE_URL}/active`, {
      method: 'GET',
      headers: defaultHeaders,
      signal,
    });
    return handleResponse(response);
  },

  async authenticateParticipant(payload) {
    const response = await fetch(`${API_BASE_URL}/authenticate`, {
      method: 'POST',
      headers: defaultHeaders,
      body: JSON.stringify(payload),
    });
    return handleResponse(response);
  },

  async getParticipantInfo(payload) {
    const response = await fetch(`${API_BASE_URL}/participant-info`, {
      method: 'POST',
      headers: defaultHeaders,
      body: JSON.stringify(payload),
    });
    return handleResponse(response);
  },

  async getParticipantNumbers(meetingId, signal) {
    const response = await fetch(`${API_BASE_URL}/${meetingId}/participant-numbers`, {
      method: 'GET',
      headers: defaultHeaders,
      signal,
    });
    return handleResponse(response);
  },

  async submitVote(payload) {
    const response = await fetch(`${API_BASE_URL}/vote`, {
      method: 'POST',
      headers: defaultHeaders,
      body: JSON.stringify(payload),
    });
    return handleResponse(response);
  },
};

export default meetingPublicApi;
