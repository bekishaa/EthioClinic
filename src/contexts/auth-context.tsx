"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import type { User, UserRole } from '@/lib/types';
import { users as initialUsers } from '@/lib/data';

interface AuthContextType {
  currentUser: User | null;
  users: User[];
  login: (userId: string) => void;
  logout: () => void;
  addUser: (user: Omit<User, 'id' | 'avatarUrl' | 'status'>) => User;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    // Set initial user on mount if not already set.
    // This ensures there's a logged-in user when the app loads.
    if (!currentUser) {
      const superAdmin = users.find(u => u.role === 'Super Admin');
      setCurrentUser(superAdmin || users[0] || null);
    }
  }, [users, currentUser]);


  const login = (userId: string) => {
    const user = users.find(u => u.id === userId);
    if (user) {
      setCurrentUser(user);
    } else {
      console.error("User not found for login:", userId);
    }
  };

  const logout = () => {
    setCurrentUser(null);
  };
  
  const addUser = (user: Omit<User, 'id' | 'avatarUrl' | 'status'>) => {
    const newId = `user-${Date.now()}`;
    const newUser: User = {
      ...user,
      id: newId,
      avatarUrl: `https://i.pravatar.cc/150?u=${newId}`,
      status: "Active",
    };
    setUsers(prevUsers => [...prevUsers, newUser]);
    return newUser;
  };

  const value = { currentUser, users, login, logout, addUser };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
