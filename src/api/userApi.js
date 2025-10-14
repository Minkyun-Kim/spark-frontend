import { buildApiBaseUrl } from './apiConfig.js';

const API_BASE_URL = buildApiBaseUrl('/api/user');

// Placeholder user API helpers. Replace with real HTTP requests when backend integration starts.
export const userApi = {
  async updateProfile(profile) {
    console.warn('userApi.updateProfile is not implemented yet', profile);
    return Promise.resolve({ success: false });
  },
  async fetchProfile(userId) {
    console.warn('userApi.fetchProfile is not implemented yet', userId);
    return Promise.resolve({ userId });
  },
  async submitWindAndSparkVote(votePayload) {
    console.warn('userApi.submitWindAndSparkVote is not implemented yet', votePayload);
    return Promise.resolve({ success: false });
  },
};

export default userApi;
