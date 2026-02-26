export type Position = 'GK' | 'CB' | 'LB' | 'RB' | 'CDM' | 'CM' | 'CAM' | 'LW' | 'RW' | 'ST';

export interface Player {
    id: string;
    name: string;
    surname: string;
    playerName: string;
    jerseyNumber: number;
    position: Position;
    age: number;
    location: string;
    avatar: string;
    strength: number; // 1-10
    skill: number; // 1-5
    teamwork: number; // 1-5
    attitude: number; // 1-5
    rating: number; // 1-5
    reviewCount: number;
    gamesPlayed: number;
    wins: number;
    goals: number;
    favouriteTeam: string;
    isOnline: boolean;
    isFriend: boolean;
    isCaptain?: boolean;
    badges: string[];
}

export interface Team {
    id: string;
    name: string;
    isPublic: boolean;
    captainId: string;
    players: Player[];
    wins: number;
    losses: number;
    goalsScored: number;
    goalsAgainst: number;
    matchesPlayed: number;
    isActive: boolean;
    sport: string;
    createdAt: string;
    avatar: string;
}

export interface Match {
    id: string;
    title: string;
    teamA: string;
    teamB: string;
    teamAScore?: number;
    teamBScore?: number;
    date: string;
    time: string;
    location: string;
    isCompleted: boolean;
    isPublic: boolean;
    players: string[];
    avgRating?: number;
    reviewed?: boolean;
    sport: string;
}

export interface Review {
    id: string;
    matchId: string;
    reviewerId: string;
    overall: number;
    organization: number;
    venue: number;
    fairPlay: number;
    comment?: string;
    createdAt: string;
}

export interface Message {
    id: string;
    senderId: string;
    content: string;
    timestamp: string;
    read: boolean;
}

export interface Conversation {
    id: string;
    type: 'dm' | 'team' | 'match';
    name: string;
    avatar: string;
    lastMessage: string;
    lastTime: string;
    unread: number;
    isOnline?: boolean;
}

export const POSITIONS: Position[] = ['GK', 'CB', 'LB', 'RB', 'CDM', 'CM', 'CAM', 'LW', 'RW', 'ST'];

export const mockCurrentUser: Player = {
    id: 'u1',
    name: 'Alex',
    surname: 'Martinez',
    playerName: 'AlexMart',
    jerseyNumber: 10,
    position: 'CAM',
    age: 24,
    location: 'New York, NY',
    avatar: '😎',
    strength: 8,
    skill: 4,
    teamwork: 5,
    attitude: 5,
    rating: 4.5,
    reviewCount: 23,
    gamesPlayed: 38,
    wins: 24,
    goals: 18,
    favouriteTeam: 'Barcelona',
    isOnline: true,
    isFriend: false,
    badges: ['🏅 Highly Rated', '⚡ Active Player'],
};

export const mockPlayers: Player[] = [
    {
        id: 'u2', name: 'Mike', surname: 'Johnson', playerName: 'MikeJ', jerseyNumber: 1,
        position: 'GK', age: 27, location: 'Brooklyn, NY', avatar: '🧤',
        strength: 9, skill: 5, teamwork: 5, attitude: 5, rating: 4.8,
        reviewCount: 56, gamesPlayed: 62, wins: 45, goals: 2,
        favouriteTeam: 'Chelsea', isOnline: true, isFriend: true,
        isCaptain: true, badges: ['👑 Captain', '🏅 Highly Rated', '🌟 Community Star'],
    },
    {
        id: 'u3', name: 'Sarah', surname: 'Rodriguez', playerName: 'SarahR', jerseyNumber: 7,
        position: 'LW', age: 22, location: 'Queens, NY', avatar: '⚡',
        strength: 8, skill: 4, teamwork: 5, attitude: 5, rating: 4.9,
        reviewCount: 72, gamesPlayed: 55, wins: 40, goals: 28,
        favouriteTeam: 'Real Madrid', isOnline: false, isFriend: true, badges: ['🌟 Community Star'],
    },
    {
        id: 'u4', name: 'Maria', surname: 'Lopez', playerName: 'MariaL', jerseyNumber: 9,
        position: 'ST', age: 25, location: 'Manhattan, NY', avatar: '🔥',
        strength: 7, skill: 3, teamwork: 4, attitude: 5, rating: 3.9,
        reviewCount: 18, gamesPlayed: 22, wins: 12, goals: 15,
        favouriteTeam: 'PSG', isOnline: true, isFriend: false, badges: [],
    },
    {
        id: 'u5', name: 'John', surname: 'Smith', playerName: 'JohnS', jerseyNumber: 5,
        position: 'CB', age: 29, location: 'Manhattan, NY', avatar: '🛡️',
        strength: 7, skill: 4, teamwork: 3, attitude: 2, rating: 2.8,
        reviewCount: 34, gamesPlayed: 40, wins: 18, goals: 3,
        favouriteTeam: 'Arsenal', isOnline: false, isFriend: false, badges: [],
    },
    {
        id: 'u6', name: 'Lisa', surname: 'Chen', playerName: 'LisaC', jerseyNumber: 8,
        position: 'CM', age: 23, location: 'Queens, NY', avatar: '💫',
        strength: 8, skill: 4, teamwork: 5, attitude: 5, rating: 4.6,
        reviewCount: 29, gamesPlayed: 31, wins: 20, goals: 11,
        favouriteTeam: 'Man City', isOnline: true, isFriend: false, badges: ['🏅 Highly Rated'],
    },
    {
        id: 'u7', name: 'Carlos', surname: 'Diaz', playerName: 'CarlosD', jerseyNumber: 11,
        position: 'RW', age: 26, location: 'Brooklyn, NY', avatar: '🎯',
        strength: 8, skill: 4, teamwork: 4, attitude: 4, rating: 4.3,
        reviewCount: 41, gamesPlayed: 48, wins: 30, goals: 22,
        favouriteTeam: 'Inter Milan', isOnline: false, isFriend: true, badges: [],
    },
];

export const mockTeams: Team[] = [
    {
        id: 't1', name: 'Thunder FC', isPublic: true, captainId: 'u2',
        players: mockPlayers.slice(0, 5).concat([mockCurrentUser]),
        wins: 5, losses: 3, goalsScored: 34, goalsAgainst: 21,
        matchesPlayed: 8, isActive: true, sport: 'Football',
        createdAt: '2025-11-01', avatar: '⚡',
    },
    {
        id: 't2', name: 'Night Wolves', isPublic: false, captainId: 'u1',
        players: [mockCurrentUser, mockPlayers[2], mockPlayers[4]],
        wins: 3, losses: 1, goalsScored: 18, goalsAgainst: 9,
        matchesPlayed: 4, isActive: true, sport: 'Football',
        createdAt: '2025-12-15', avatar: '🐺',
    },
    {
        id: 't3', name: 'Red Dragons', isPublic: true, captainId: 'u3',
        players: [mockPlayers[1], mockPlayers[3], mockPlayers[5], mockCurrentUser],
        wins: 8, losses: 5, goalsScored: 42, goalsAgainst: 30,
        matchesPlayed: 13, isActive: false, sport: 'Football',
        createdAt: '2025-08-20', avatar: '🐉',
    },
];

export const mockMatches: Match[] = [
    {
        id: 'm1', title: 'Sunday Football', teamA: 'Thunder FC', teamB: 'Red Dragons',
        date: 'Sunday, March 3', time: '3:00 PM',
        location: 'Central Park, Field 5', isCompleted: false, isPublic: true,
        players: mockPlayers.map(p => p.id).concat([mockCurrentUser.id]), sport: 'Football',
    },
    {
        id: 'm2', title: 'Wednesday Cup', teamA: 'Night Wolves', teamB: 'Blue Stars',
        date: 'Wednesday, March 6', time: '6:00 PM',
        location: 'Brooklyn Field, Court 2', isCompleted: false, isPublic: true,
        players: mockPlayers.slice(0, 3).map(p => p.id), sport: 'Football',
    },
    {
        id: 'm3', title: 'Sunday Football', teamA: 'Team A', teamB: 'Team B',
        teamAScore: 5, teamBScore: 3,
        date: 'Feb 28', time: '5:00 PM',
        location: 'Central Park, Field 5', isCompleted: true, isPublic: true,
        players: mockPlayers.map(p => p.id), avgRating: 4.8, reviewed: false, sport: 'Football',
    },
    {
        id: 'm4', title: 'Friday Kickoff', teamA: 'Thunder FC', teamB: 'Night Owls',
        teamAScore: 3, teamBScore: 3,
        date: 'Feb 21', time: '7:00 PM',
        location: 'School Gym', isCompleted: true, isPublic: false,
        players: mockPlayers.slice(0, 4).map(p => p.id), avgRating: 4.5, reviewed: true, sport: 'Football',
    },
];

export const mockConversations: Conversation[] = [
    { id: 'c1', type: 'dm', name: 'Mike Johnson', avatar: '🧤', lastMessage: 'See you Sunday!', lastTime: '2m ago', unread: 2, isOnline: true },
    { id: 'c2', type: 'team', name: 'Thunder FC', avatar: '⚡', lastMessage: 'Mike: Training at 5pm', lastTime: '15m ago', unread: 5, isOnline: undefined },
    { id: 'c3', type: 'match', name: 'Sunday Football', avatar: '⚽', lastMessage: 'Sarah: I\'m coming!', lastTime: '1h ago', unread: 0, isOnline: undefined },
    { id: 'c4', type: 'dm', name: 'Sarah Rodriguez', avatar: '⚡', lastMessage: 'Great game yesterday!', lastTime: '3h ago', unread: 0, isOnline: false },
    { id: 'c5', type: 'dm', name: 'Carlos Diaz', avatar: '🎯', lastMessage: 'You: Thanks for the pass!', lastTime: '1d ago', unread: 0, isOnline: false },
];

export const mockFriendRequests = {
    received: [
        { player: mockPlayers[3], mutualFriends: 12, sentDaysAgo: 1 },
        { player: mockPlayers[4], mutualFriends: 5, sentDaysAgo: 3 },
    ],
    sent: [
        { player: mockPlayers[2], sentDaysAgo: 2 },
    ],
};

export const performanceData = [
    { month: 'Sep', goals: 2, rating: 4.2, winRate: 55 },
    { month: 'Oct', goals: 3, rating: 4.3, winRate: 60 },
    { month: 'Nov', goals: 4, rating: 4.4, winRate: 65 },
    { month: 'Dec', goals: 3, rating: 4.3, winRate: 58 },
    { month: 'Jan', goals: 5, rating: 4.5, winRate: 70 },
    { month: 'Feb', goals: 4, rating: 4.5, winRate: 63 },
];

export const adminStats = {
    avgPlayerRating: 4.3,
    avgMatchRating: 4.6,
    totalReviews: 2847,
    flaggedUsers: [
        { player: mockPlayers[3], overallRating: 2.8, lowAttitudeReviews: 8 },
    ],
    topPlayers: [
        { player: mockPlayers[1], rating: 4.9, reviews: 72 },
        { player: mockPlayers[0], rating: 4.8, reviews: 56 },
        { player: mockPlayers[5], rating: 4.7, reviews: 45 },
    ],
    topVenues: [
        { name: 'Central Park', rating: 4.9 },
        { name: 'School Gym', rating: 4.7 },
        { name: 'Beach Court', rating: 4.5 },
    ],
};
