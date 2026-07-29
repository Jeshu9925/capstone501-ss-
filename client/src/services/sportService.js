import axios from 'axios';
const API_URL = '/api/sports/';

const createSport = async (sportData, token) => {
  const config = { headers: { Authorization: `Bearer ${token}` } };
  const response = await axios.post(API_URL, sportData, config);
  return response.data;
};

const getSports = async (token) => {
  const config = { headers: { Authorization: `Bearer ${token}` } };
  const response = await axios.get(API_URL, config);
  return response.data;
};

const sportService = { createSport, getSports };
export default sportService;