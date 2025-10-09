const API_BASE_URL = '/api/admin';

// Placeholder admin API helpers. Replace with real HTTP requests when backend is ready.
export const adminApi = {
  async createMeeting(payload) {
    console.warn('adminApi.createMeeting is not implemented yet', payload);
    return Promise.resolve({ success: false });
  },
  async getMeetingDetail(meetingId) {
    console.warn('adminApi.getMeetingDetail is not implemented yet', meetingId);
    return Promise.resolve({ meetingId });
  },
  async listProfiles(params = {}) {
    console.warn('adminApi.listProfiles is not implemented yet', params);
    return Promise.resolve({ items: [], total: 0 });
  },
};

export default adminApi;
