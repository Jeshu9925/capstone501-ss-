import axios from 'axios';
const API_URL = '/api/sessions/';

const getConfig = (token) => ({
  headers: { Authorization: `Bearer ${token}` },
});

const createSession = async (sessionData, token) => {
  const response = await axios.post(API_URL, sessionData, getConfig(token));
  return response.data;
};

const getAvailableSessions = async (token) => {
  const response = await axios.get(API_URL, getConfig(token));
  return response.data;
};

const getSessionDetails = async (sessionId, token) => {
  const response = await axios.get(API_URL + sessionId, getConfig(token));
  return response.data;
};

const getMyCreatedSessions = async (token) => {
    const response = await axios.get(API_URL + 'my-created', getConfig(token));
    return response.data;
}

const getMyJoinedSessions = async (token) => {
    const response = await axios.get(API_URL + 'my-joined', getConfig(token));
    return response.data;
}

const joinSession = async (sessionId, token) => {
  const response = await axios.put(API_URL + sessionId + '/join', {}, getConfig(token));
  return response.data;
};

const cancelSession = async (sessionId, reason, token) => {
  const response = await axios.put(API_URL + sessionId + '/cancel', { reason }, getConfig(token));
  return response.data;
};

const getSessionReports = async (token) => {
  const response = await axios.get(API_URL + 'reports', getConfig(token));
  return response.data;
};

const sessionService = {
  createSession,
  getAvailableSessions,
  getSessionDetails,
  getMyCreatedSessions,
  getMyJoinedSessions,
  joinSession,
  cancelSession,
  getSessionReports,
};

export default sessionService;