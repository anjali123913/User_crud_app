// import axios from 'axios';

// const API_BASE_URL = 'http://localhost:5000';

// const api = axios.create({
//   baseURL: API_BASE_URL,
//   headers: {
//     'Content-Type': 'application/json',
//   },
// });

// export const userAPI = {
//   // Get all users
//   getAllUsers: async () => {
//     try {
//       const response = await api.get('/users');
//       return response.data;
//     } catch (error) {
//       console.error('Error fetching users:', error);
//       throw error;
//     }
//   },

//   // Get single user
//   getUser: async (id) => {
//     try {
//       const response = await api.get(`/users/${id}`);
//       return response.data;
//     } catch (error) {
//       console.error(`Error fetching user ${id}:`, error);
//       throw error;
//     }
//   },

//   // Create user
//   createUser: async (userData) => {
//     try {
//       const response = await api.post('/users', userData);
//       return response.data;
//     } catch (error) {
//       console.error('Error creating user:', error);
//       throw error;
//     }
//   },

//   // Update user
//   updateUser: async (id, userData) => {
//     try {
//       const response = await api.put(`/users/${id}`, userData);
//       return response.data;
//     } catch (error) {
//       console.error(`Error updating user ${id}:`, error);
//       throw error;
//     }
//   },

//   // Delete user
//   deleteUser: async (id) => {
//     try {
//       await api.delete(`/users/${id}`);
//       return true;
//     } catch (error) {
//       console.error(`Error deleting user ${id}:`, error);
//       throw error;
//     }
//   },
// };

// export default api;

import axios from "axios";

const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});

export const userAPI = {
  getAllUsers: async () => {
    const res = await api.get("/users");
    return res.data;
  },
};

export default api;
