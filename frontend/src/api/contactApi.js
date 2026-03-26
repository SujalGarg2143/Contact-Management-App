import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || '';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

// Get all contacts with optional query params
export const fetchContacts = async (params = {}) => {
  const { data } = await api.get('/contacts', { params });
  return data;
};

// Get single contact
export const fetchContact = async (id) => {
  const { data } = await api.get(`/contacts/${id}`);
  return data;
};

// Create a new contact
export const createContact = async (contactData) => {
  const { data } = await api.post('/contacts', contactData);
  return data;
};

// Update a contact
export const updateContact = async (id, contactData) => {
  const { data } = await api.put(`/contacts/${id}`, contactData);
  return data;
};

// Delete a contact
export const deleteContact = async (id) => {
  const { data } = await api.delete(`/contacts/${id}`);
  return data;
};

export default api;
