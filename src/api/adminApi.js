import { buildApiBaseUrl } from './apiConfig.js';

const API_BASE_URL = buildApiBaseUrl('/api/admin');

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

export const adminApi = {
  async listMeetings(signal) {
    const response = await fetch(`${API_BASE_URL}/meetings`, {
      method: 'GET',
      headers: defaultHeaders,
      signal,
    });
    return handleResponse(response);
  },

  async createMeeting(payload) {
    const response = await fetch(`${API_BASE_URL}/meetings`, {
      method: 'POST',
      headers: defaultHeaders,
      body: JSON.stringify(payload),
    });
    return handleResponse(response);
  },

  async getMeetingDetail(meetingId, signal) {
    const response = await fetch(`${API_BASE_URL}/meetings/${meetingId}`, {
      method: 'GET',
      headers: defaultHeaders,
      signal,
    });
    return handleResponse(response);
  },

  async addParticipant(meetingId, payload) {
    const response = await fetch(`${API_BASE_URL}/meetings/${meetingId}/participants`, {
      method: 'POST',
      headers: defaultHeaders,
      body: JSON.stringify(payload),
    });
    return handleResponse(response);
  },

  async updateParticipant(meetingId, participantId, payload) {
    const response = await fetch(`${API_BASE_URL}/meetings/${meetingId}/participants/${participantId}`, {
      method: 'PUT',
      headers: defaultHeaders,
      body: JSON.stringify(payload),
    });
    return handleResponse(response);
  },

  async deleteMeeting(meetingId) {
    const response = await fetch(`${API_BASE_URL}/meetings/${meetingId}`, {
      method: 'DELETE',
      headers: defaultHeaders,
    });
    return handleResponse(response);
  },

  async removeParticipant(meetingId, participantId) {
    const response = await fetch(`${API_BASE_URL}/meetings/${meetingId}/participants/${participantId}`, {
      method: 'DELETE',
      headers: defaultHeaders,
    });
    const result = await handleResponse(response);
    return result ?? { success: true };
  },

  async listProfiles(params = {}) {
    console.warn('adminApi.listProfiles is not implemented yet', params);
    return Promise.resolve({ items: [], total: 0 });
  },
};

export default adminApi;
