import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem('user');
        return saved ? JSON.parse(saved) : null;
    });

    const [users, setUsers] = useState(() => {
        const saved = localStorage.getItem('users');
        return saved ? JSON.parse(saved) : [];
    });

    const login = (username, password) => {
        // Check if user exists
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
    };

    const register = (username, password, email) => {
        // Check if user already exists
        if (users.find(u => u.username === username)) {
            return { success: false, error: 'Username already exists' };
        }

        const newUser = {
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
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
