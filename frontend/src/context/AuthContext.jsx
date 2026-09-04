import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  useEffect(() => {
    const initAuth = async () => {
      const token = api.getToken();
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const res = await api.getCurrentUser();
        if (res.success && res.user) {
          setUser(res.user);
        } else {
          api.setToken(null);
          setUser(null);
        }
      } catch (err) {
        console.warn('Session expired or invalid token:', err.message);
        api.setToken(null);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  const login = async (email, password, remember = true) => {
    setAuthError(null);
    try {
      const res = await api.login(email, password, remember);
      if (res.success && res.user) {
        setUser(res.user);
        return { success: true, user: res.user };
      }
      throw new Error(res.message || 'Login failed');
    } catch (err) {
      setAuthError(err.message);
      return { success: false, error: err.message };
    }
  };

  const register = async (name, email, password, remember = true) => {
    setAuthError(null);
    try {
      const res = await api.register(name, email, password, remember);
      if (res.success && res.user) {
        setUser(res.user);
        return { success: true, user: res.user };
      }
      throw new Error(res.message || 'Registration failed');
    } catch (err) {
      setAuthError(err.message);
      return { success: false, error: err.message };
    }
  };

  // Quick Demo Login for instant testing without typing
  const demoLogin = async () => {
    setAuthError(null);
    const demoEmail = 'demo@pocketify.io';
    const demoPass = 'password123';
    const demoName = 'Pocketify Demo User';

    try {
      const loginRes = await api.login(demoEmail, demoPass);
      if (loginRes.success && loginRes.user) {
        setUser(loginRes.user);
        return { success: true, user: loginRes.user };
      }
    } catch {
      // If demo user doesn't exist yet, auto register demo user
      try {
        const regRes = await api.register(demoName, demoEmail, demoPass);
        if (regRes.success && regRes.user) {
          setUser(regRes.user);
          return { success: true, user: regRes.user };
        }
      } catch (regErr) {
        setAuthError(regErr.message);
        return { success: false, error: regErr.message };
      }
    }
  };

  const logout = () => {
    api.setToken(null);
    setUser(null);
    setAuthError(null);
  };

  const updateProfile = async (name, email) => {
    try {
      const res = await api.updateProfile(name, email);
      if (res.success && res.user) {
        setUser(res.user);
        return { success: true, user: res.user };
      }
      throw new Error(res.message || 'Profile update failed');
    } catch (err) {
      return { success: false, error: err.message };
    }
  };

  const updatePassword = async (currentPassword, newPassword) => {
    try {
      const res = await api.updatePassword(currentPassword, newPassword);
      return { success: res.success, message: res.message };
    } catch (err) {
      return { success: false, error: err.message };
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        authError,
        login,
        register,
        demoLogin,
        logout,
        updateProfile,
        updatePassword,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
