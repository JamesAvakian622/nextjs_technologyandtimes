'use client';

import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';

interface User {
    username: string;
    id: string;
}

interface StoredUser extends User {
    password: string;
    email: string;
    createdAt: string;
}

interface AuthResult {
    success: boolean;
    error?: string;
}

interface AuthContextType {
    user: User | null;
    login: (username: string, password: string) => AuthResult;
    register: (username: string, password: string, email: string) => AuthResult;
    logout: () => void;
    mounted: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [mounted, setMounted] = useState(false);
    const [user, setUser] = useState<User | null>(null);
    const [users, setUsers] = useState<StoredUser[]>([]);

    useEffect(() => {
        const savedUser = localStorage.getItem('user');
        const savedUsers = localStorage.getItem('users');
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }
        if (savedUsers) {
            setUsers(JSON.parse(savedUsers));
        }
        setMounted(true);
    }, []);

    const login = useCallback((username: string, password: string): AuthResult => {
        const existingUser = users.find(
            u => u.username === username && u.password === password
        );

        if (existingUser) {
            const userData = { username: existingUser.username, id: existingUser.id };
            setUser(userData);
            localStorage.setItem('user', JSON.stringify(userData));
            return { success: true };
        }

        return { success: false, error: 'Invalid credentials' };
    }, [users]);

    const register = useCallback((username: string, password: string, email: string): AuthResult => {
        if (users.find(u => u.username === username)) {
            return { success: false, error: 'Username already exists' };
        }

        const newUser: StoredUser = {
            id: Date.now().toString(),
            username,
            password,
            email,
            createdAt: new Date().toISOString(),
        };

        const updatedUsers = [...users, newUser];
        setUsers(updatedUsers);
        localStorage.setItem('users', JSON.stringify(updatedUsers));

        const userData = { username: newUser.username, id: newUser.id };
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));

        return { success: true };
    }, [users]);

    const logout = useCallback(() => {
        setUser(null);
        localStorage.removeItem('user');
    }, []);

    return (
        <AuthContext.Provider value={{ user, login, register, logout, mounted }}>
            {children}
        </AuthContext.Provider>
    );
};
