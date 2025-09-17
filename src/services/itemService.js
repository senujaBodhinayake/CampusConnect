// src/services/itemService.js

import API from './api';

// Get all lost items
const getLostItems = async () => {
  const res = await API.get('/items?type=lost');
  return res.data;
};

// Get all found items
const getFoundItems = async () => {
  const res = await API.get('/items?type=found');
  return res.data;
};

// Get items added by the logged-in user
const getUserItems = async () => {
  const token = localStorage.getItem('token');
  const res = await API.get('/items/user', {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
};

export default {
  getLostItems,
  getFoundItems,
  getUserItems
};
