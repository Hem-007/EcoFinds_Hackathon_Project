import React, { createContext, useState, useEffect } from 'react';
import jwtDecode from 'jwt-decode';
import axiosInstance from '../api/axiosInstance';
import { getToken, setToken, removeToken } from '../utils/storage';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setTokenState] = useState(() => getToken());
  const [user, setUser] = useState(() => {
    if (token) {
      try {
        return jwtDecode(token);
      } catch {
        return null;
      }
    }
    return null;
  });

  useEffect(() => {
    if (token) {
      try {
        const decodedUser = jwtDecode(token);
        setUser(decodedUser);
        setToken(token);
      } catch {
        setUser(null);
        setToken(null);
      }
    } else {
      setUser(null);
      removeToken();
    }
  }, [token]);

  async function login(email, password) {
    try {
      const response = await axiosInstance.post('/auth/login', {
        email,
        password,
      });
      const newToken = response.data.token;
      setTokenState(newToken);
      setToken(newToken);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message || 'Login failed. Please try again.',
      };
    }
  }

  function logout() {
    setTokenState(null);
    setUser(null);
    removeToken();
  }

  async function refreshToken() {
    try {
      const response = await axiosInstance.post('/auth/refresh');
      const newToken = response.data.token;
      setTokenState(newToken);
      setToken(newToken);
      return { success: true };
    } catch {
      logout();
      return { success: false };
    }
  }

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider
      value={{ user, token, login, logout, refreshToken, isAuthenticated }}
    >
      {children}
    </AuthContext.Provider>
  );
}
