import React, { createContext, useContext, useState, ReactNode } from 'react';
import { mockCurrentUser, mockPlayers, mockTeams, mockMatches, mockConversations, Player, Team, Match } from '../data/mockData';

interface AppContextType {
    currentUser: Player;
    setCurrentUser: (u: Player) => void;
    players: Player[];
    teams: Team[];
    matches: Match[];
    conversations: typeof mockConversations;
    isAdmin: boolean;
    isLoggedIn: boolean;
    login: () => void;
    logout: () => void;
    friendRequests: string[];
    sendFriendRequest: (playerId: string) => void;
    acceptFriendRequest: (playerId: string) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
    const [currentUser, setCurrentUser] = useState(mockCurrentUser);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [friendRequests, setFriendRequests] = useState<string[]>([]);

    const login = () => setIsLoggedIn(true);
    const logout = () => setIsLoggedIn(false);

    const sendFriendRequest = (playerId: string) => {
        setFriendRequests(prev => [...prev, playerId]);
    };

    const acceptFriendRequest = (playerId: string) => {
        setFriendRequests(prev => prev.filter(id => id !== playerId));
    };

    // Superadmin check
    const isAdmin = currentUser.playerName === 'Asobear' || currentUser.playerName === 'AlexMart';

    return (
        <AppContext.Provider value={{
            currentUser, setCurrentUser,
            players: mockPlayers,
            teams: mockTeams,
            matches: mockMatches,
            conversations: mockConversations,
            isAdmin,
            isLoggedIn, login, logout,
            friendRequests, sendFriendRequest, acceptFriendRequest,
        }}>
            {children}
        </AppContext.Provider>
    );
}

export function useApp() {
    const ctx = useContext(AppContext);
    if (!ctx) throw new Error('useApp must be used within AppProvider');
    return ctx;
}
