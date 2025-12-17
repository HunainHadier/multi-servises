// src/utils/auth.js

// Token store
export const setToken = (token) => localStorage.setItem("token", token);

// Token read
export const getToken = () => localStorage.getItem("token");

// Token delete (logout)
export const removeToken = () => localStorage.removeItem("token");

// Check login
export const isLoggedIn = () => !!getToken();
