import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8080/api'
});

// Automatically attach JWT token to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Extract .data from consistent response format
API.interceptors.response.use(
  (response) => {
    // If response has our ApiResponse format, extract data
    if (response.data && response.data.hasOwnProperty('success')) {
      response.data = response.data.data || response.data;
    }
    return response;
  },
  (error) => {
    // Extract error message from any object error response
    const data = error.response?.data;
    if (data && typeof data === 'object') {
      if (typeof data.message === 'string' && data.message.length > 0) {
        error.response.data = data.message;
      } else if (Array.isArray(data.errors) && data.errors.length > 0) {
        // Spring @Valid error format
        const first = data.errors[0];
        error.response.data = first.defaultMessage || first.message || 'Validation failed';
      } else if (typeof data.error === 'string') {
        error.response.data = data.error;
      } else {
        error.response.data = 'Request failed';
      }
    }
    return Promise.reject(error);
  }
);

// ======== AUTH ========
export const register = (data) => API.post('/users/register', data);
export const login = (data) => API.post('/users/login', data);
export const getMyProfile = () => API.get('/users/me');

// ======== CARS ========
export const getAllCars = () => API.get('/cars');
export const getCarById = (id) => API.get(`/cars/${id}`);
export const addCar = (data) => API.post('/cars', data);
export const deleteCar = (id) => API.delete(`/cars/${id}`);
export const getAdminCars = () => API.get('/cars/admin');

// ======== AUCTIONS ========
export const getAllAuctions = () => API.get('/auctions');
export const getAuctionsByStatus = (status) => API.get(`/auctions/status?status=${status}`);
export const getAuctionById = (id) => API.get(`/auctions/${id}`);
export const createAuction = (data) => API.post('/auctions', data);
export const deleteAuction = (id) => API.delete(`/auctions/${id}`);
export const getAdminAuctions = () => API.get('/auctions/admin');

// ======== BIDS ========
export const placeBid = (auctionId, amount) => API.post(`/auctions/${auctionId}/bid?amount=${amount}`);
export const getBidHistory = (auctionId) => API.get(`/auctions/${auctionId}/bids`);
export const getBidCount = (auctionId) => API.get(`/auctions/${auctionId}/bids/count`);

// ======== USERS ========
export const getAllUsers = () => API.get('/users');
export const getUserById = (id) => API.get(`/users/${id}`);
export const getUserWins = (id) => API.get(`/users/${id}/wins`);
export const getUserBids = (id) => API.get(`/users/${id}/bids`);
export const getUsersByRole = (role) => API.get(`/users/role?role=${role}`)