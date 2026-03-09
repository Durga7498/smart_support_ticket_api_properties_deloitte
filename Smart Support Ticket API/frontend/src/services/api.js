import axios from 'axios';

const API = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
});

// ─── Users ───────────────────────────────────────────────
export const getUsers = () => API.get('/users');
export const getUserById = (id) => API.get(`/users/${id}`);
export const createUser = (data) => API.post('/users', data);

// ─── Tickets ─────────────────────────────────────────────
export const getTickets = () => API.get('/tickets');
export const getTicketById = (id) => API.get(`/tickets/${id}`);
export const createTicket = (data) => API.post('/tickets', data);

export const filterTickets = (status, priority) => {
  const params = {};
  if (status) params.status = status;
  if (priority) params.priority = priority;
  return API.get('/tickets/filter', { params });
};

export const updateStatus = (id, status) =>
  API.put(`/tickets/${id}/status`, { status });

export const updatePriority = (id, priority) =>
  API.put(`/tickets/${id}/priority`, { priority });

export const assignTicket = (id, userId) =>
  API.put(`/tickets/${id}/assign/${userId}`);

// ─── Comments ────────────────────────────────────────────
export const getComments = (ticketId) =>
  API.get(`/tickets/${ticketId}/comments`);

export const addComment = (ticketId, data) =>
  API.post(`/tickets/${ticketId}/comments`, data);
